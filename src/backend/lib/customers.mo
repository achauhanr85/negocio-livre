import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Common "../types/common";
import T "../types/customers";

module {
  public type Customer = T.Customer;
  public type HealthRecord = T.HealthRecord;
  public type Result<A, B> = Common.Result<A, B>;

  // ── Fuzzy helpers ──────────────────────────────────────────────────────────

  // Normalise: lowercase, keep only alphanumeric chars
  func normaliseName(s : Text) : Text {
    let lower = Text.toLower(s);
    Text.fromIter(lower.toIter().filter(func(c : Char) : Bool {
      (c >= 'a' and c <= 'z') or (c >= '0' and c <= '9')
    }));
  };

  // Build bigrams (pairs of consecutive chars) as an array of 2-char texts
  func bigrams(s : Text) : [Text] {
    let chars = s.toArray();
    let n = chars.size();
    if (n < 2) return [];
    var i = 0;
    let buf = List.empty<Text>();
    while (i + 1 < n) {
      buf.add(Text.fromChar(chars[i]) # Text.fromChar(chars[i + 1]));
      i += 1;
    };
    buf.toArray();
  };

  // Jaccard similarity on bigrams: |A ∩ B| / |A ∪ B|
  func bigramJaccard(a : Text, b : Text) : Float {
    let ba = bigrams(normaliseName(a));
    let bb = bigrams(normaliseName(b));
    if (ba.size() == 0 and bb.size() == 0) return 1.0;
    if (ba.size() == 0 or bb.size() == 0) return 0.0;
    var intersect : Nat = 0;
    for (bg in ba.vals()) {
      for (bg2 in bb.vals()) {
        if (bg == bg2) { intersect += 1 };
      };
    };
    let union_ : Nat = ba.size() + bb.size() - intersect;
    if (union_ == 0) return 1.0;
    intersect.toFloat() / union_.toFloat();
  };

  // Phone similarity
  func phoneSimilarity(a : Text, b : Text) : Float {
    if (a == b) return 1.0;
    // count shared digit chars
    let digitsA = a.toArray().filter(func(c : Char) : Bool { c >= '0' and c <= '9' });
    let digitsB = b.toArray().filter(func(c : Char) : Bool { c >= '0' and c <= '9' });
    var shared : Nat = 0;
    for (d in digitsA.vals()) {
      for (d2 in digitsB.vals()) {
        if (d == d2) { shared += 1 };
      };
    };
    if (shared > 6) 0.9 else 0.0;
  };

  // ── Public API ─────────────────────────────────────────────────────────────

  public func checkFuzzyDuplicate(
    customers : List.List<Customer>,
    name : Text,
    phone : Text,
    distributorId : Text,
  ) : [(Customer, Float)] {
    let results = List.empty<(Customer, Float)>();
    customers.forEach(func(c : Customer) {
      if (c.distributorId == distributorId and c.isActive) {
        let nameScore = bigramJaccard(name, c.name);
        let phoneScore = phoneSimilarity(phone, c.phone);
        let score = if (phoneScore > nameScore) phoneScore else nameScore;
        if (score >= 0.65) {
          results.add((c, score));
        };
      };
    });
    // sort by score desc
    let arr = results.toArray();
    arr.sort(func(a : (Customer, Float), b : (Customer, Float)) : { #less; #equal; #greater } {
      if (a.1 > b.1) { #less }
      else if (a.1 < b.1) { #greater }
      else { #equal }
    });
  };

  public func createCustomer(
    customers : List.List<Customer>,
    c : Customer,
  ) : Result<Customer, Text> {
    let dupes = checkFuzzyDuplicate(customers, c.name, c.phone, c.distributorId);
    // check if any match exceeds 0.8
    let highMatch = dupes.find(func(pair : (Customer, Float)) : Bool { pair.1 >= 0.8 });
    switch (highMatch) {
      case (?(match, score)) {
        #err("Possible duplicate customer found: '" # match.name # "' (similarity " # debug_show(score) # ")")
      };
      case null {
        let saved : Customer = { c with isActive = true; createdAt = Time.now() };
        customers.add(saved);
        #ok(saved)
      };
    };
  };

  public func getCustomers(customers : List.List<Customer>, distributorId : Text) : [Customer] {
    customers.filter(func(c : Customer) : Bool {
      c.distributorId == distributorId and c.isActive
    }).toArray();
  };

  public func getCustomer(customers : List.List<Customer>, id : Text) : ?Customer {
    customers.find(func(c : Customer) : Bool { c.id == id });
  };

  public func updateCustomer(
    customers : List.List<Customer>,
    c : Customer,
  ) : Result<Customer, Text> {
    var found = false;
    customers.mapInPlace(func(existing : Customer) : Customer {
      if (existing.id == c.id) {
        found := true;
        { existing with
          name = c.name;
          phone = c.phone;
          email = c.email;
          updatedAt = c.updatedAt;
          updatedBy = c.updatedBy;
        }
      } else { existing }
    });
    if (not found) {
      return #err("Customer not found: " # c.id);
    };
    switch (customers.find(func(cu : Customer) : Bool { cu.id == c.id })) {
      case (?updated) { #ok(updated) };
      case null { #err("Customer not found after update") };
    };
  };

  public func addHealthRecord(
    healthRecords : List.List<HealthRecord>,
    r : HealthRecord,
  ) : Result<HealthRecord, Text> {
    // BMI = weight(kg) / height(m)^2
    let bmi = if (r.height > 0.0) {
      r.weight / (r.height * r.height)
    } else { 0.0 };
    let saved : HealthRecord = {
      r with
      bmi = bmi;
      recordedAt = Time.now();
    };
    healthRecords.add(saved);
    #ok(saved);
  };

  public func getHealthRecords(
    healthRecords : List.List<HealthRecord>,
    customerId : Text,
  ) : [HealthRecord] {
    let filtered = healthRecords.filter(func(r : HealthRecord) : Bool {
      r.customerId == customerId
    });
    let arr = filtered.toArray();
    arr.sort(func(a : HealthRecord, b : HealthRecord) : { #less; #equal; #greater } {
      if (a.recordedAt > b.recordedAt) { #less }
      else if (a.recordedAt < b.recordedAt) { #greater }
      else { #equal }
    });
  };

  // CSV: header: name,phone,email
  public func importCustomersCSV(
    customers : List.List<Customer>,
    data : Text,
    distributorId : Text,
    createdBy : Text,
  ) : Result<Nat, Text> {
    let lines = data.split(#char '\n');
    var count : Nat = 0;
    var first = true;
    var rowIndex : Nat = 0;
    for (line in lines) {
      let trimmed = line.trim(#char ' ');
      if (first) {
        first := false; // skip header
      } else if (not trimmed.isEmpty()) {
        let cols = trimmed.split(#char ',');
        let colArr = cols.toArray();
        if (colArr.size() >= 3) {
          let name = colArr[0].trim(#char ' ');
          let phone = colArr[1].trim(#char ' ');
          let email = colArr[2].trim(#char ' ');
          let now = Time.now();
          let id = "cust-import-" # distributorId # "-" # rowIndex.toText();
          let newCustomer : Customer = {
            id = id;
            distributorId = distributorId;
            name = name;
            phone = phone;
            email = email;
            isActive = true;
            createdAt = now;
            createdBy = createdBy;
            updatedAt = now;
            updatedBy = createdBy;
          };
          let dupes = checkFuzzyDuplicate(customers, name, phone, distributorId);
          let highMatch = dupes.find(func(pair : (Customer, Float)) : Bool { pair.1 >= 0.8 });
          switch (highMatch) {
            case null {
              customers.add(newCustomer);
              count += 1;
            };
            case _ {}; // skip duplicate
          };
        };
        rowIndex += 1;
      };
    };
    #ok(count);
  };

  public func exportCustomersCSV(customers : List.List<Customer>, distributorId : Text) : Text {
    let header = "id,name,phone,email,created_at";
    let rows = customers.filter(func(c : Customer) : Bool {
      c.distributorId == distributorId and c.isActive
    });
    let lines = List.empty<Text>();
    lines.add(header);
    rows.forEach(func(c : Customer) {
      let row = c.id # "," # c.name # "," # c.phone # "," # c.email # "," # c.createdAt.toText();
      lines.add(row);
    });
    Text.join(lines.values(), "\n");
  };
};
