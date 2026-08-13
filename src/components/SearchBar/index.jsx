import { useState } from "react";
import styled from "styled-components";

const SearchWrapper = styled.div`
  width: 100%;

  display: flex;

  justify-content: center;

  margin: 2rem auto;
`;

const SearchForm = styled.form`
  width: 100%;

  max-width: 850px;

  display: flex;

  gap: 1rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const SearchInput = styled.input`
  flex: 1;

  padding: 1rem 1.25rem;

  border-radius: 14px;

  border: 1px solid #d2d2d7;

  font-size: 1rem;
`;

const SearchButton = styled.button`
  padding: 1rem 2rem;

  border-radius: 14px;

  background: #0071e3;

  color: #ffffff;

  font-weight: 600;

  &:hover {
    background: #0077ed;
  }
`;

function SearchBar({ onSearch }) {
  const [artist, setArtist] =
    useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!artist.trim()) {
      return;
    }

    onSearch(artist.trim());
  };

  return (
    <SearchWrapper>
      <SearchForm
        onSubmit={handleSubmit}
      >
        <SearchInput
          type="text"
          placeholder="Buscar artista..."
          value={artist}
          onChange={(event) =>
            setArtist(
              event.target.value
            )
          }
        />

        <SearchButton type="submit">
          Buscar
        </SearchButton>
      </SearchForm>
    </SearchWrapper>
  );
}

export default SearchBar;