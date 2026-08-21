import styled from "styled-components";

import Song from "../Song";

const SongsContainer = styled.section`
  display: grid;

  grid-template-columns:
    repeat(
      auto-fit,
      minmax(220px, 1fr)
    );

  gap: 1.5rem;
`;

function Songs({ songs }) {
  if (!Array.isArray(songs)) {
    return null;
  }

  return (
    <SongsContainer>
      {songs.map((song) => (
        <Song
          key={song.idAlbum}
          song={song}
        />
      ))}
    </SongsContainer>
  );
}

export default Songs;