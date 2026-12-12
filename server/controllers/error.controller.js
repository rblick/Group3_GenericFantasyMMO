/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Legacy error handler, superseded by Express middleware.
*/
function handleError(req, res) {
  // Your code to handle the error
}
function getErrorMessage(errMsg) {
  console.log(errMsg);
} // Export the controller function
export default {
  handleError: handleError,
  getErrorMessage: getErrorMessage,
};
