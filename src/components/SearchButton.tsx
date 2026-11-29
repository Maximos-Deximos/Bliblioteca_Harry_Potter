type SearchButtonProps = {
  onClick: () => void
  disabled?: boolean
}

function SearchButton({ onClick, disabled = false }: SearchButtonProps) {
  return (
    <button
      type="button"
      className="search-button"
      onClick={onClick}
      disabled={disabled}
    >
      Buscar Livros
    </button>
  )
}

export default SearchButton
