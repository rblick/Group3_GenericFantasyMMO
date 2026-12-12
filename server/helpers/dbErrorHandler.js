/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Convert database errors into form feedback.
*/
// Report validation messages without exposing raw database errors.
const getErrorMessage = (err) => {
  if (err?.code === 11000 || err?.code === 11001) {
    return "Username or email already exists";
  }

  if (err?.name === "ValidationError" && err.errors) {
    return Object.values(err.errors)
      .map((validationError) => validationError.message)
      .join(", ");
  }

  if (err?.name === "CastError") return "Invalid value supplied";
  return "Unable to complete the request";
};

export default { getErrorMessage };
