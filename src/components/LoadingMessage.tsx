function LoadingMessage() {
  return (
    <p className="loading-message" role="status" aria-live="polite">
      <span className="loading-message__spinner" aria-hidden="true" />
      Buscando livros...
    </p>
  )
}

export default LoadingMessage
