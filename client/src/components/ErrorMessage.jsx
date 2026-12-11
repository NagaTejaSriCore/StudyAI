
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message">
      <h3>Something went wrong!</h3>

      <p>{message}</p>

      {onRetry && (
        <button onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
