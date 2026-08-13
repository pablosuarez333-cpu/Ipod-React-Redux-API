import { Link, NavLink as RouterNavLink } from "react-router-dom";
import styled from "styled-components";

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 1.2rem 2rem;

  background: #ffffff;
  border-bottom: 1px solid #e5e5e7;

  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderLogo = styled(Link)`
  font-size: 1.6rem;
  font-weight: 700;

  color: #1d1d1f;
  text-decoration: none;
`;

const HeaderNav = styled.nav`
  display: flex;
  gap: 1.5rem;
`;

const NavLink = styled(RouterNavLink)`
  color: #424245;
  text-decoration: none;

  &:hover {
    color: #0071e3;
  }

  &.active {
    color: #0071e3;
    font-weight: 600;
  }
`;

function Header() {
  return (
    <HeaderContainer>
      <HeaderLogo to="/">
        iPod Playlist
      </HeaderLogo>

      <HeaderNav>
        <NavLink to="/">
          Biblioteca
        </NavLink>
      </HeaderNav>
    </HeaderContainer>
  );
}

export default Header;