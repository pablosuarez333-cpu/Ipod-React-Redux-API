import { useState } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import styled from "styled-components";

import Header from "../Header";
import Footer from "../Footer";
import SearchBar from "../SearchBar";
import SearchResults from "../SearchResults";

import { removeSong } from "../../redux/libraryActions";

const LibrarySection = styled.section`
  margin-top: 4rem;

  scroll-margin-top: 100px;
`;

const SectionHeader = styled.div`
  display: flex;

  justify-content: space-between;
  align-items: center;

  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
`;

const SongCount = styled.span`
  color: #6e6e73;
`;

const EmptyMessage = styled.p`
  padding: 2rem;

  background: #ffffff;

  border-radius: 18px;

  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.08);

  color: #6e6e73;

  text-align: center;
`;

const LibraryList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 1rem;
`;

const LibraryItem = styled.article`
  display: flex;

  align-items: center;

  gap: 1rem;

  padding: 1rem;

  background: #ffffff;

  border-radius: 16px;

  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.08);

  @media (max-width: 600px) {
    align-items: flex-start;

    flex-direction: column;
  }
`;

const LibraryImage = styled.img`
  width: 80px;

  height: 80px;

  border-radius: 12px;

  object-fit: cover;
`;

const LibraryInfo = styled.div`
  flex: 1;
`;

const LibraryTitle = styled.h3`
  margin-bottom: 0.25rem;
`;

const LibraryArtist = styled.p`
  color: #6e6e73;
`;

const LibraryAlbum = styled.p`
  color: #6e6e73;

  font-size: 0.9rem;
`;

const RemoveButton = styled.button`
  padding: 0.75rem 1rem;

  border-radius: 10px;

  background: #f5f5f7;

  color: #1d1d1f;

  font-weight: 600;

  transition:
    background 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: #ff3b30;

    color: #ffffff;
  }
`;

function Library() {
  const [artist, setArtist] =
    useState("Coldplay");

  const library = useSelector(
    (state) => state
  );

  const dispatch = useDispatch();

  const handleRemoveSong = (songId) => {
    dispatch(removeSong(songId));
  };

  return (
    <>
      <Header />

      <main>
        <SearchBar
          onSearch={setArtist}
        />

        <SearchResults
          artist={artist}
        />

        <LibrarySection id="library">
          <SectionHeader>
            <SectionTitle>
              Mi biblioteca
            </SectionTitle>

            <SongCount>
              {library.length} elemento
              {library.length !== 1
                ? "s"
                : ""}
            </SongCount>
          </SectionHeader>

          {library.length === 0 ? (
            <EmptyMessage>
              Todavía no has agregado
              música a tu biblioteca.
            </EmptyMessage>
          ) : (
            <LibraryList>
              {library.map((song) => (
                <LibraryItem
                  key={song.id}
                >
                  <LibraryImage
                    src={song.image}
                    alt={song.album}
                  />

                  <LibraryInfo>
                    <LibraryTitle>
                      {song.title}
                    </LibraryTitle>

                    <LibraryArtist>
                      {song.artist}
                    </LibraryArtist>

                    <LibraryAlbum>
                      Álbum:{" "}
                      {song.album}
                    </LibraryAlbum>
                  </LibraryInfo>

                  <RemoveButton
                    type="button"
                    onClick={() =>
                      handleRemoveSong(
                        song.id
                      )
                    }
                  >
                    Eliminar
                  </RemoveButton>
                </LibraryItem>
              ))}
            </LibraryList>
          )}
        </LibrarySection>
      </main>

      <Footer />
    </>
  );
}

export default Library;