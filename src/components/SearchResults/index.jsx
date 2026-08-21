import {
  useSelector,
} from "react-redux";

import styled from "styled-components";

import Songs from "../Songs";

const ResultsSection = styled.section`
  margin-top: 2rem;
`;

const ResultsTitle = styled.h2`
  margin-bottom: 1.5rem;

  color: #1d1d1f;
`;

const Message = styled.p`
  padding: 2rem;

  background: #ffffff;

  border-radius: 18px;

  box-shadow:
    0 4px 16px
    rgba(0, 0, 0, 0.08);

  color: #6e6e73;

  text-align: center;
`;

const ErrorContainer = styled.div`
  padding: 1.5rem;

  background: #ffffff;

  border-radius: 18px;

  box-shadow:
    0 4px 16px
    rgba(0, 0, 0, 0.08);

  color: #1d1d1f;

  text-align: center;
`;

function SearchResults() {
  const {
    artist,
    results,
    loading,
    error,
  } = useSelector(
    (state) => state.search
  );

  if (loading) {
    return (
      <ResultsSection>
        <Message>
          Cargando resultados...
        </Message>
      </ResultsSection>
    );
  }

  if (error) {
    return (
      <ResultsSection>
        <ErrorContainer>
          <p>
            Hubo un problema al cargar
            los datos.
          </p>

          <p>{error}</p>
        </ErrorContainer>
      </ResultsSection>
    );
  }

  if (!results.length) {
    return (
      <ResultsSection>
        <Message>
          {artist
            ? `No se encontraron resultados para "${artist}".`
            : "Busca un artista para comenzar."}
        </Message>
      </ResultsSection>
    );
  }

  return (
    <ResultsSection>
      <ResultsTitle>
        Resultados para "{artist}"
      </ResultsTitle>

      <Songs songs={results} />
    </ResultsSection>
  );
}

export default SearchResults;