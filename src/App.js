import React from "react";
import styled, { createGlobalStyle } from "styled-components";
import logo from "./default.svg";

const orange = "#FF6A00";

const GlobalStyle = createGlobalStyle`
  body {
    background: #181c25;
    color: #f5f6fa;
    font-family: 'Inter', Arial, sans-serif;
    margin: 0;
    padding: 0;
  }
`;

const Header = styled.header`
  background: #23283a;
  padding: 2rem 0 1rem 0;
  text-align: center;
  border-bottom: 1px solid #2e3448;
`;

const Logo = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 12px;
  svg {
    height: 48px;
    width: auto;
  }
`;

const Title = styled.h1`
  color: ${orange};
  font-size: 2.5rem;
  margin: 0.5rem 0;
`;

const Subtitle = styled.p`
  color: #bfc9db;
  font-size: 1.2rem;
  margin: 0;
`;

const Main = styled.main`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
`;

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Card = styled.div`
  background: #23283a;
  border-radius: 12px;
  box-shadow: 0 2px 8px #0002;
  padding: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
`;

const CardIcon = styled.div`
  font-size: 2.5rem;
  color: ${orange};
`;

const CardContent = styled.div``;

const CardTitle = styled.h2`
  color: ${orange};
  font-size: 1.2rem;
  margin: 0 0 0.5rem 0;
`;

const CardText = styled.p`
  margin: 0;
`;

const Footer = styled.footer`
  text-align: center;
  color: #bfc9db;
  padding: 2rem 0 1rem 0;
  border-top: 1px solid #2e3448;
  margin-top: 2rem;
`;

const ButtonGroup = styled.div`
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Button = styled.a`
  display: inline-block;
  background: ${orange};
  color: #181c25;
  font-weight: bold;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.2s;
  &:hover {
    background: #d95a00;
  }
`;

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Header>
        <Logo>
          <img src={logo} alt="StackSpot Logo" style={{ height: 48 }} />
        </Logo>
        <Title>StackSpot no TDC São Paulo 2025</Title>
        <Subtitle>
          Descubra como acelerar, padronizar e inovar no desenvolvimento de software!
        </Subtitle>
      </Header>
      <Main>
        <CardList>
          <Card>
            <CardIcon>🎤</CardIcon>
            <CardContent>
              <CardTitle>Palestras Exclusivas</CardTitle>
              <CardText>
                Participe de sessões dedicadas ao StackSpot e entenda como a plataforma está revolucionando o ciclo de vida do desenvolvimento de software, desde a primeira linha de código até o deploy em produção.
              </CardText>
            </CardContent>
          </Card>
          <Card>
            <CardIcon>🤝</CardIcon>
            <CardContent>
              <CardTitle>Networking com Especialistas</CardTitle>
              <CardText>
                Converse com o time StackSpot, tire dúvidas ao vivo e conheça cases reais de empresas que já aceleram seus projetos com a plataforma.
              </CardText>
            </CardContent>
          </Card>
          <Card>
            <CardIcon>🚀</CardIcon>
            <CardContent>
              <CardTitle>Demonstrações Práticas</CardTitle>
              <CardText>
                Veja na prática como criar aplicações, padronizar stacks, automatizar tarefas e integrar IA generativa ao seu fluxo de trabalho usando StackSpot EDP e StackSpot AI.
              </CardText>
            </CardContent>
          </Card>
          <Card>
            <CardIcon>💡</CardIcon>
            <CardContent>
              <CardTitle>Inovação e Tendências</CardTitle>
              <CardText>
                Fique por dentro das tendências em Inteligência Artificial, DevOps, arquitetura de software e descubra como o StackSpot pode ser o diferencial competitivo para sua equipe.
              </CardText>
            </CardContent>
          </Card>
          <Card>
            <CardIcon>🎁</CardIcon>
            <CardContent>
              <CardTitle>Conteúdos e Brindes Exclusivos</CardTitle>
              <CardText>
                Ganhe acesso a materiais exclusivos, e-books, cupons e brindes ao visitar o estande StackSpot no TDC!
              </CardText>
            </CardContent>
          </Card>
        </CardList>
      </Main>
      <Footer>
        <strong>Não perca!</strong> Visite o estande StackSpot no TDC São Paulo 2025 e transforme a forma como você desenvolve software.
        <ButtonGroup>
          <Button href="https://ai.stackspot.com/" target="_blank" rel="noopener">
            Home StackSpot AI
          </Button>
          <Button href="https://ai.stackspot.com/docs/pt-br/" target="_blank" rel="noopener">
            Documentação StackSpot AI
          </Button>
          <Button href="https://app.stackspot.com/" target="_blank" rel="noopener">
            Home StackSpot EDP
          </Button>
        </ButtonGroup>
      </Footer>
    </>
  );
}