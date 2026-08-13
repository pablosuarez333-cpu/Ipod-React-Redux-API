import { Link, useParams } from "react-router-dom";
import styled from "styled-components";

import useFetch from "../hooks/useFetch";

const DetailContainer = styled.section`
  max-width: 1000px;
  margin: 2rem auto;
  padding: 2rem;

  background: #ffffff;

  border-radius: 20px;

  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.08);
`;

const BackLink = styled(Link)`
  display: inline-block;

  margin-bottom: 1.5rem;

  color: #0071e3;

  font-weight: 600;

  text-decoration: none;

  &:hover {
    color: #0077ed;
  }
`;

const DetailTitle = styled.h2`
  margin-bottom: 1rem;

  color: #1d1d1f;
`;

const DetailImage = styled.img`
  width: 100%;
  max-width: 400px;

  display: block;

  margin: 0 auto 2rem;

  border-radius: 16px;
`;

const DetailText = styled.p`
  margin-bottom: 0.75rem;

  color: #424245;

  line-height: 1.6;
`;

const Message = styled.p`
  padding: 2rem;

  text-align: center;

  color: #6e6e73;
`;

function SongDetail() {
  const { id } = useParams();

  const url =
    `/audiodb/api/v1/json/2/album.php?m=${id}`;
    

  const {
    data,
    loading,
    error,
  } = useFetch(url);

  if (loading) {
    return (
      <Message>
        Cargando información del álbum...
      </Message>
    );
  }

  if (error) {
    return (
      <Message>
        Hubo un problema al cargar el álbum.
      </Message>
    );
  }

  if (!data?.album?.length) {
    return (
      <Message>
        No se encontró información para este álbum.
      </Message>
    );
  }

  const album = data.album[0];

  return (
    <DetailContainer>
      <BackLink to="/">
        ← Volver a la biblioteca
      </BackLink>

      <DetailTitle>
        {album.strAlbum}
      </DetailTitle>

      <DetailImage
        src={album.strAlbumThumb}
        alt={album.strAlbum}
      />

      <DetailText>
        <strong>Artista:</strong>{" "}
        {album.strArtist || "Desconocido"}
      </DetailText>

      <DetailText>
        <strong>Año:</strong>{" "}
        {album.intYearReleased || "Desconocido"}
      </DetailText>

      <DetailText>
        <strong>Género:</strong>{" "}
        {album.strGenre || "Desconocido"}
      </DetailText>

      <DetailText>
        <strong>Estilo:</strong>{" "}
        {album.strStyle || "Desconocido"}
      </DetailText>

      <DetailText>
        {album.strDescriptionEN ||
          "Sin descripción disponible."}
      </DetailText>
    </DetailContainer>
  );
}

export default SongDetail;