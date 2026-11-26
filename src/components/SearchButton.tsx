type SearchButtonProps = {
  onClick: () => void
}

function SearchButton({ onClick }: SearchButtonProps) {
  return (
    <button type="button" className="search-button" onClick={onClick}>
      Buscar Livros
    </button>
  )
}

export default SearchButton
