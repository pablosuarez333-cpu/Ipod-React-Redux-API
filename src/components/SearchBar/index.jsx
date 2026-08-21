import { useState } from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import styled from "styled-components";

import {
  setArtist,
} from "../../state/slices/searchSlice";

import {
  fetchSongs,
} from "../../state/thunks/fetchSongs";

const SearchSection = styled.section`
  margin-top: 2rem;
  padding: 1.5rem;

  background: #ffffff;

  border-radius: 18px;

  box-shadow:
    0 4px 16px
    rgba(0, 0, 0, 0.08);
`;

const SearchTitle = styled.h2`
  margin-bottom: 1rem;

  color: #1d1d1f;
`;

const SearchForm = styled.form`
  display: flex;

  gap: 0.75rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const SearchInput = styled.input`
  flex: 1;

  padding: 0.9rem 1rem;

  border: 1px solid #d2d2d7;

  border-radius: 10px;

  outline: none;

  font-size: 1rem;

  &:focus {
    border-color: #0071e3;
  }
`;

const SearchButton = styled.button`
  padding: 0.9rem 1.5rem;

  border-radius: 10px;

  background: #0071e3;

  color: #ffffff;

  font-weight: 600;

  &:hover {
    background: #0077ed;
  }

  &:disabled {
    background: #a1a1a6;

    cursor: default;
  }
`;

function SearchBar() {
  const dispatch = useDispatch();

  const artist = useSelector(
    (state) => state.search.artist
  );

  const loading = useSelector(
    (state) => state.search.loading
  );

  const [
    input,
    setInput,
  ] = useState(artist);

  const handleSubmit = (event) => {
    event.preventDefault();

    const searchArtist =
      input.trim();

    if (!searchArtist) {
      return;
    }

    dispatch(
      setArtist(searchArtist)
    );

    dispatch(
      fetchSongs(searchArtist)
    );
  };

  return (
    <SearchSection>
      <SearchTitle>
        Buscar música
      </SearchTitle>

      <SearchForm
        onSubmit={handleSubmit}
      >
        <SearchInput
          type="text"
          value={input}
          onChange={(event) =>
            setInput(event.target.value)
          }
          placeholder="Escribe un artista..."
          aria-label="Buscar artista"
        />

        <SearchButton
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Buscando..."
            : "Buscar"}
        </SearchButton>
      </SearchForm>
    </SearchSection>
  );
}

export default SearchBar;