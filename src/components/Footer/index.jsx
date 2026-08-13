import styled from "styled-components";

const FooterContainer = styled.footer`
  margin-top: 3rem;

  padding: 2rem;

  text-align: center;

  background: #f5f5f7;

  border-top: 1px solid #d2d2d7;
`;

const FooterText = styled.p`
  color: #6e6e73;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterText>
        iPod Playlist — Biblioteca musical
      </FooterText>
    </FooterContainer>
  );
}

export default Footer;