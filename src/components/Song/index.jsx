import styled from "styled-components";
import { Link } from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  addSong,
} from "../../state/slices/librarySlice";

const SongCard = styled.article`
  background: #ffffff;

  border-radius: 18px;

  overflow: hidden;

  box-shadow:
    0 4px 16px
    rgba(0, 0, 0, 0.08);

  display: flex;

  flex-direction: column;

  transition:
    transform 0.25s ease;
`;

const SongImage = styled.img`
  width: 100%;

  height: 220px;

  object-fit: cover;
`;

const SongTitle = styled.h3`
  padding: 1rem 1rem 0.5rem;
`;

const SongArtist = styled.p`
  padding: 0 1rem;

  color: #6e6e73;
`;

const SongYear = styled.p`
  padding: 0 1rem;

  color: #6e6e73;
`;

const Actions = styled.div`
  display: flex;

  flex-direction: column;

  gap: 0.75rem;

  padding: 1rem;

  margin-top: auto;
`;

const ActionButton = styled.button`
  width: 100%;

  padding: 0.85rem;

  border-radius: 12px;

  background: #0071e3;

  color: #ffffff;

  font-weight: 600;

  &:hover {
    background: #0077ed;
  }

  &:disabled {
    background: #a1a1a6;

    cursor: default;

    transform: none;
  }
`;

const DetailLink = styled(Link)`
  width: 100%;

  padding: 0.85rem;

  border-radius: 12px;

  background: #f5f5f7;

  color: #1d1d1f;

  font-weight: 600;

  text-align: center;

  &:hover {
    background: #e5e5e7;
  }
`;

function Song({ song }) {
  const dispatch = useDispatch();

  const library = useSelector(
    (state) => state.library
  );

  const isInLibrary =
    library.some(
      (item) =>
        item.id === song.idAlbum
    );

  const handleAddSong = () => {
    const normalizedSong = {
      id: song.idAlbum,

      title: song.strAlbum,

      artist: song.strArtist,

      album: song.strAlbum,

      image: song.strAlbumThumb,

      year: song.intYearReleased,
    };

    dispatch(
      addSong(normalizedSong)
    );
  };

  return (
    <SongCard>
      <SongImage
        src={song.strAlbumThumb}
        alt={song.strAlbum}
      />

      <SongTitle>
        {song.strAlbum}
      </SongTitle>

      <SongArtist>
        {song.strArtist}
      </SongArtist>

      <SongYear>
        {song.intYearReleased ||
          "Año desconocido"}
      </SongYear>

      <Actions>
        <ActionButton
          type="button"
          onClick={handleAddSong}
          disabled={isInLibrary}
        >
          {isInLibrary
            ? "En mi biblioteca"
            : "Agregar a mi biblioteca"}
        </ActionButton>

        <DetailLink
          to={`/song/${song.idAlbum}`}
        >
          Ver detalles
        </DetailLink>
      </Actions>
    </SongCard>
  );
}

export default Song;