type ErrorMessageProps = {
  message: string
  onRetry: () => void
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__text">{message}</p>

      <button type="button" className="error-message__retry" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  )
}

export default ErrorMessage
