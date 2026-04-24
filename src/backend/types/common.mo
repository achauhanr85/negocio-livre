module {
  public type UserId = Text;
  public type DistributorId = Text;
  public type Timestamp = Int;

  public type Result<T, E> = { #ok : T; #err : E };
};
