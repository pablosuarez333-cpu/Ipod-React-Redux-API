import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import styled from "styled-components";

const DetailContainer = styled.section`
  max-width: 1000px;

  margin: 2rem auto;

  padding: 2rem;

  background: #ffffff;

  border-radius: 20px;

  box-shadow:
    0 4px 16px
    rgba(0, 0, 0, 0.08);
`;

const BackLink = styled(Link)`
  display: inline-block;

  margin-bottom: 1.5rem;

  color: #0071e3;

  font-weight: 600;

  text-decoration: none;
`;

const DetailTitle = styled.h2`
  margin-bottom: 1rem;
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

  line-height: 1.6;
`;

function SongDetail() {
  const { id } = useParams();

  const [album, setAlbum] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    const controller =
      new AbortController();

    const fetchAlbum = async () => {
      setLoading(true);
      setError(null);
      setAlbum(null);

      try {
        const url =
          `/audiodb/api/v1/json/2/album.php?m=${encodeURIComponent(
            id
          )}`;

        const response =
          await fetch(url, {
            signal:
              controller.signal,
          });

        if (!response.ok) {
          throw new Error(
            `Error HTTP: ${response.status}`
          );
        }

        const data =
          await response.json();

        if (
          !data?.album?.length
        ) {
          throw new Error(
            "No se encontró información del álbum."
          );
        }

        setAlbum(data.album[0]);
      } catch (requestError) {
        if (
          requestError.name ===
          "AbortError"
        ) {
          return;
        }

        setError(
          requestError.message ||
            "No fue posible cargar el álbum."
        );
      } finally {
        if (
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      }
    };

    fetchAlbum();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (loading) {
    return (
      <DetailContainer>
        <p>Cargando...</p>
      </DetailContainer>
    );
  }

  if (error) {
    return (
      <DetailContainer>
        <BackLink to="/">
          ← Volver
        </BackLink>

        <p>{error}</p>
      </DetailContainer>
    );
  }

  if (!album) {
    return (
      <DetailContainer>
        <BackLink to="/">
          ← Volver
        </BackLink>

        <p>
          No se encontró información.
        </p>
      </DetailContainer>
    );
  }

  return (
    <DetailContainer>
      <BackLink to="/">
        ← Volver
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
        {album.strArtist}
      </DetailText>

      <DetailText>
        <strong>Año:</strong>{" "}
        {album.intYearReleased ||
          "Desconocido"}
      </DetailText>

      <DetailText>
        <strong>Género:</strong>{" "}
        {album.strGenre ||
          "Desconocido"}
      </DetailText>

      <DetailText>
        <strong>Estilo:</strong>{" "}
        {album.strStyle ||
          "Desconocido"}
      </DetailText>

      <DetailText>
        {album.strDescriptionEN ||
          "Sin descripción disponible."}
      </DetailText>
    </DetailContainer>
  );
}

export default SongDetail;