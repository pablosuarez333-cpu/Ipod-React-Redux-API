import styled from "styled-components";

import useFetch from "../../hooks/useFetch";
import Songs from "../Songs";



const Message = styled.p`
  margin-top: 2rem;
  text-align: center;
  color: #6e6e73;
`;

const ErrorContainer = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;

  background: #ffffff;
  border-radius: 16px;

  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.08);

  text-align: center;
`;

const RetryButton = styled.button`
  margin-top: 1rem;
  padding: 0.8rem 1.2rem;

  border-radius: 10px;

  background: #0071e3;
  color: #ffffff;

  font-weight: 600;

  &:hover {
    background: #0077ed;
  }
`;

function SearchResults({ artist }) {
  const url = artist
    ? `/audiodb/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(
        artist
      )}`
    : null;
    

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(url);

  if (!artist) {
    return (
      <Message>
        Busca un artista para comenzar.
      </Message>
    );
  }

  if (loading) {
    return (
      <Message>
        Cargando resultados...
      </Message>
    );
  }

  if (error) {
    return (
      <ErrorContainer>
        <p>
          Hubo un problema al cargar los datos.
        </p>

        <p>{error}</p>

        <RetryButton
          type="button"
          onClick={refetch}
        >
          Reintentar
        </RetryButton>
      </ErrorContainer>
    );
  }

  if (!data || !data.album) {
    return (
      <Message>
        No se encontraron resultados.
      </Message>
    );
  }

  return <Songs songs={data.album} />;
}

export default SearchResults;