
/* =====================================================
   BOOK SWAP MANAGEMENT SYSTEM
   HOME PAGE
   ===================================================== */


/* =====================================================
   1. IMPORTS
===================================================== */

import { useState } from "react";

import styled from "styled-components";

import {
  BookOpen,
  Search,
  ArrowRight,
  Heart,
  Menu,

} from "lucide-react";


/* =====================================================
   2. SCRIPT
   JavaScript logic and sample data
===================================================== */

// Sample books (temporary data)
// Later, these will come from our C# API.

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Personal Development",
    condition: "Very Good",
    owner: "John Mwangi",
    cover: "#D7C7A5",
    textColor: "#30251D"
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    condition: "Good",
    owner: "Mary Wanjiku",
    cover: "#C6D2C4",
    textColor: "#263A2B"
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Business",
    condition: "Very Good",
    owner: "David Kimani",
    cover: "#D7B77B",
    textColor: "#392A19"
  },
  {
    id: 4,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    condition: "Like New",
    owner: "Sarah Njeri",
    cover: "#D6D9E5",
    textColor: "#252D49"
  }
];


/* =====================================================
   3. TEMPLATE
   Main React component and page structure
===================================================== */

function Home() {

  // Search input state
  const [searchTerm, setSearchTerm] = useState("");

  // Mobile navigation state
  const [menuOpen, setMenuOpen] = useState(false);

  // Filter books according to search input
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageWrapper>

      {/* ================= NAVIGATION ================= */}

      <Navbar>

        <Logo>
          <BookOpen size={28} />
          <span>BookSwap</span>
        </Logo>

        <MenuButton onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={24} />
        </MenuButton>

        <NavLinks $open={menuOpen}>
          <NavLink href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <NavLink href="#books" onClick={() => setMenuOpen(false)}>
            Browse Books
          </NavLink>

          <NavLink href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How It Works
          </NavLink>

          <AuthLinks>
            <LoginLink href="#login">Login</LoginLink>
            <RegisterLink href="#register">Get Started</RegisterLink>
          </AuthLinks>
        </NavLinks>

      </Navbar>


      {/* ================= HERO SECTION ================= */}

      <HeroSection id="home">

        <HeroContent>

          <SmallHeading>
            <BookOpen size={16} />
            A COMMUNITY OF BOOK LOVERS
          </SmallHeading>

          <HeroTitle>
            Every Book Deserves
            <br />
            <Highlight>A New Story.</Highlight>
          </HeroTitle>

          <HeroDescription>
            Discover books, connect with fellow readers
            and exchange stories. Give your old books
            a new home while finding your next favourite read.
          </HeroDescription>

          <HeroButtons>
            <PrimaryButton href="#books">
              Explore Books
              <ArrowRight size={18} />
            </PrimaryButton>

            <SecondaryButton href="#how-it-works">
              How It Works
            </SecondaryButton>
          </HeroButtons>

          <HeroNote>
            Read more. Spend less. Share knowledge.
          </HeroNote>

        </HeroContent>

        <HeroVisual>
          <DecorativeCircle />

          <HeroBook>
            <BookCoverLabel>THE ART OF READING</BookCoverLabel>
            <BookCoverTitle>
              Stories
              <br />
              Worth
              <br />
              Sharing.
            </BookCoverTitle>
            <BookCoverAuthor>BOOKSWAP COLLECTION</BookCoverAuthor>
          </HeroBook>

          <FloatingNote>
            <BookOpen size={20} />
            <span>Discover your next read</span>
          </FloatingNote>

        </HeroVisual>

      </HeroSection>


      {/* ================= SEARCH SECTION ================= */}

      <SearchSection>

        <SearchHeading>
          <h2>Find Your Next Book</h2>
          <p>Search by title, author or category.</p>
        </SearchHeading>

        <SearchBox>
          <Search size={21} />

          <SearchInput
            type="text"
            placeholder="What would you like to read?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <SearchButton>
            Search
          </SearchButton>
        </SearchBox>

      </SearchSection>


      {/* ================= BOOK LISTINGS ================= */}

      <BooksSection id="books">

        <SectionHeader>

          <div>
            <SectionEyebrow>EXPLORE THE COLLECTION</SectionEyebrow>
            <SectionTitle>Recently Added Books</SectionTitle>
            <SectionDescription>
              Find interesting books shared by other readers.
            </SectionDescription>
          </div>

          <ViewAll href="#books">
            View All <ArrowRight size={17} />
          </ViewAll>

        </SectionHeader>


        <BooksGrid>

          {filteredBooks.length > 0 ? (

            filteredBooks.map((book) => (

              <BookCard key={book.id}>

                <CoverArea $cover={book.cover}>

                  <FavoriteButton aria-label="Add to favourites">
                    <Heart size={18} />
                  </FavoriteButton>

                  <BookCover $cover={book.cover} $color={book.textColor}>
                    <CoverSmall>BOOK COLLECTION</CoverSmall>
                    <CoverTitle>{book.title}</CoverTitle>
                    <CoverAuthor>{book.author}</CoverAuthor>
                  </BookCover>

                </CoverArea>

                <BookInformation>

                  <Category>{book.category}</Category>

                  <BookTitle>{book.title}</BookTitle>

                  <Author>By {book.author}</Author>

                  <BookMeta>
                    <Condition>{book.condition}</Condition>
                    <Owner>By {book.owner}</Owner>
                  </BookMeta>

                  <BookAction href="#login">
                    Request a Swap
                    <ArrowRight size={16} />
                  </BookAction>

                </BookInformation>

              </BookCard>

            ))

          ) : (

            <EmptyMessage>
              <BookOpen size={35} />
              <h3>No books found</h3>
              <p>Try searching using a different title or author.</p>
            </EmptyMessage>

          )}

        </BooksGrid>

      </BooksSection>


      {/* ================= HOW IT WORKS ================= */}

      <HowSection id="how-it-works">

        <SectionEyebrow>GET STARTED</SectionEyebrow>

        <SectionTitle>How BookSwap Works</SectionTitle>

        <SectionDescription>
          Exchanging books has never been easier.
        </SectionDescription>

        <StepsGrid>

          <StepCard>
            <StepNumber>01</StepNumber>
            <BookOpen size={30} />
            <h3>List Your Books</h3>
            <p>
              Upload books you have already read
              and make them available for exchange.
            </p>
          </StepCard>

          <StepCard>
            <StepNumber>02</StepNumber>
            <Search size={30} />
            <h3>Discover Books</h3>
            <p>
              Explore books shared by other readers
              and find something interesting.
            </p>
          </StepCard>

          <StepCard>
            <StepNumber>03</StepNumber>
            <ArrowRight size={30} />
            <h3>Exchange & Enjoy</h3>
            <p>
              Send an exchange request, agree on
              the handover and enjoy your new book.
            </p>
          </StepCard>

        </StepsGrid>

      </HowSection>


      {/* ================= FOOTER ================= */}

      <Footer>

        <FooterBrand>
          <BookOpen size={25} />
          <span>BookSwap</span>
        </FooterBrand>

        <FooterText>
          Connecting readers through the love of books.
        </FooterText>

        <FooterBottom>
          © 2026 BookSwap Management System. All rights reserved.
        </FooterBottom>

      </Footer>

    </PageWrapper>
  );
}


/* =====================================================
   4. CSS
   Styling using styled-components
===================================================== */

const PageWrapper = styled.div`
  font-family: 'Georgia', serif;
  color: #172B46;
  background: #FFFFFF;
  min-height: 100vh;
`;

const Navbar = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 8%;
  background: white;
  border-bottom: 1px solid #EDF0F4;
  position: relative;
  z-index: 10;

  @media (max-width: 768px) {
    padding: 18px 5%;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 25px;
  font-weight: bold;
  color: #17345B;
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #17345B;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;

  @media (max-width: 768px) {
    display: ${({ $open }) => $open ? "flex" : "none"};
    flex-direction: column;
    align-items: stretch;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    padding: 25px 5%;
    background: white;
    box-shadow: 0 8px 15px #00000010;
    gap: 20px;
  }
`;

const NavLink = styled.a`
  text-decoration: none;
  color: #526174;
  font-size: 15px;

  &:hover {
    color: #17345B;
  }
`;

const AuthLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const LoginLink = styled.a`
  text-decoration: none;
  color: #17345B;
  font-weight: bold;
`;

const RegisterLink = styled.a`
  text-decoration: none;
  background: #17345B;
  color: white;
  padding: 12px 22px;
  border-radius: 5px;
  font-size: 14px;
  text-align: center;

  &:hover {
    background: #244C78;
  }
`;

const HeroSection = styled.section`
  background: #F2F5F9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 85px 10%;
  min-height: 440px;
  overflow: hidden;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 65px 7%;
  }
`;

const HeroContent = styled.div`
  max-width: 570px;
`;

const SmallHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  color: #6B7890;
  font-family: Arial, sans-serif;
  font-size: 12px;
  letter-spacing: 2px;
  margin-bottom: 25px;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const HeroTitle = styled.h1`
  font-size: clamp(40px, 5vw, 65px);
  line-height: 1.12;
  color: #17345B;
  margin: 0;
  font-weight: 500;
`;

const Highlight = styled.span`
  color: #A17B50;
  font-style: italic;
`;

const HeroDescription = styled.p`
  font-family: Arial, sans-serif;
  color: #647187;
  line-height: 1.8;
  font-size: 16px;
  max-width: 490px;
  margin: 25px 0;

  @media (max-width: 768px) {
    margin: 25px auto;
  }
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 768px) {
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const PrimaryButton = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  background: #17345B;
  color: white;
  padding: 15px 23px;
  border-radius: 4px;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 14px;

  &:hover {
    background: #294D78;
  }
`;

const SecondaryButton = styled.a`
  border: 1px solid #17345B;
  color: #17345B;
  padding: 15px 23px;
  border-radius: 4px;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 14px;
`;

const HeroNote = styled.p`
  color: #8994A3;
  font-family: Arial, sans-serif;
  font-size: 12px;
  margin-top: 25px;
`;

const HeroVisual = styled.div`
  position: relative;
  width: 320px;
  height: 340px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    margin-top: 40px;
    transform: scale(0.9);
  }
`;

const DecorativeCircle = styled.div`
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: #DCE5EF;
`;

const HeroBook = styled.div`
  position: relative;
  z-index: 1;
  width: 190px;
  height: 270px;
  padding: 25px 20px;
  background: linear-gradient(135deg, #284C75, #102744);
  box-shadow: 12px 15px 25px #172B4640;
  border-left: 9px solid #0D1F35;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #F7EAD4;
`;

const BookCoverLabel = styled.span`
  font-size: 9px;
  letter-spacing: 2px;
`;

const BookCoverTitle = styled.h2`
  font-size: 34px;
  line-height: 1.15;
  font-style: italic;
  font-weight: normal;
`;

const BookCoverAuthor = styled.span`
  font-size: 8px;
  letter-spacing: 2px;
`;

const FloatingNote = styled.div`
  position: absolute;
  z-index: 2;
  right: -15px;
  bottom: 35px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: white;
  color: #17345B;
  box-shadow: 0 5px 20px #172B4615;
  font-family: Arial, sans-serif;
  font-size: 12px;
`;

const SearchSection = styled.section`
  padding: 55px 10%;
  text-align: center;
`;

const SearchHeading = styled.div`
  h2 {
    font-size: 29px;
    font-weight: 500;
    color: #17345B;
  }

  p {
    color: #7A8797;
    font-family: Arial, sans-serif;
    font-size: 14px;
  }
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 650px;
  margin: 30px auto 0;
  padding: 8px 10px 8px 18px;
  border: 1px solid #DCE2E9;
  border-radius: 5px;
  color: #78869A;

  @media (max-width: 500px) {
    flex-wrap: wrap;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  font-family: Arial, sans-serif;
  font-size: 14px;
  color: #17345B;
  padding: 10px 0;
`;

const SearchButton = styled.button`
  border: none;
  background: #17345B;
  color: white;
  padding: 13px 25px;
  border-radius: 4px;
  cursor: pointer;
  font-family: Arial, sans-serif;

  &:hover {
    background: #294D78;
  }
`;

const BooksSection = styled.section`
  padding: 65px 10%;
  background: #FAFBFC;

  @media (max-width: 768px) {
    padding: 55px 6%;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
  gap: 20px;
`;

const SectionEyebrow = styled.p`
  color: #A17B50;
  font-family: Arial, sans-serif;
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: bold;
`;

const SectionTitle = styled.h2`
  color: #17345B;
  font-size: 32px;
  font-weight: 500;
  margin: 10px 0;
`;

const SectionDescription = styled.p`
  font-family: Arial, sans-serif;
  font-size: 14px;
  color: #7A8797;
`;

const ViewAll = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #17345B;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 13px;
  font-weight: bold;
`;

const BooksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const BookCard = styled.article`
  background: white;
  border: 1px solid #E9EDF2;
  border-radius: 5px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px #17345B12;
  }
`;

const CoverArea = styled.div`
  position: relative;
  background: ${({ $cover }) => $cover};
  min-height: 230px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FavoriteButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  border-radius: 50%;
  background: white;
  color: #17345B;
  width: 35px;
  height: 35px;
  display: grid;
  place-items: center;
  cursor: pointer;
`;

const BookCover = styled.div`
  background: ${({ $cover }) => $cover};
  color: ${({ $color }) => $color};
  border: 1px solid #FFFFFF80;
  border-left: 7px solid #00000025;
  box-shadow: 5px 8px 15px #00000020;
  width: 125px;
  height: 175px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const CoverSmall = styled.span`
  font-family: Arial, sans-serif;
  font-size: 7px;
  letter-spacing: 1px;
`;

const CoverTitle = styled.h3`
  font-size: 19px;
  line-height: 1.2;
  overflow-wrap: anywhere;
`;

const CoverAuthor = styled.span`
  font-family: Arial, sans-serif;
  font-size: 9px;
`;

const BookInformation = styled.div`
  padding: 18px;
`;

const Category = styled.span`
  color: #A17B50;
  font-family: Arial, sans-serif;
  font-size: 10px;
  font-weight: bold;
  text-transform: uppercase;
`;

const BookTitle = styled.h3`
  color: #17345B;
  font-size: 18px;
  margin: 10px 0 5px;
`;

const Author = styled.p`
  font-family: Arial, sans-serif;
  color: #7A8797;
  font-size: 12px;
  margin: 0 0 15px;
`;

const BookMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 15px;
  border-bottom: 1px solid #EDF0F4;
`;

const Condition = styled.span`
  color: #347456;
  font-family: Arial, sans-serif;
  font-size: 11px;
`;

const Owner = styled.span`
  color: #7A8797;
  font-family: Arial, sans-serif;
  font-size: 11px;
`;

const BookAction = styled.a`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #17345B;
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 12px;
  text-decoration: none;
  padding-top: 15px;
`;

const EmptyMessage = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 50px;
  color: #7A8797;
  font-family: Arial, sans-serif;

  h3 {
    color: #17345B;
  }
`;

const HowSection = styled.section`
  text-align: center;
  padding: 80px 10%;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 45px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  position: relative;
  padding: 35px 25px;
  border: 1px solid #E9EDF2;
  border-radius: 5px;
  color: #A17B50;

  h3 {
    color: #17345B;
    font-size: 20px;
  }

  p {
    color: #7A8797;
    font-family: Arial, sans-serif;
    font-size: 13px;
    line-height: 1.8;
  }
`;

const StepNumber = styled.span`
  position: absolute;
  top: 15px;
  right: 20px;
  font-size: 24px;
  color: #E3E8EF;
  font-weight: bold;
`;

const Footer = styled.footer`
  background: #142B49;
  color: white;
  text-align: center;
  padding: 45px 10% 20px;
`;

const FooterBrand = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: bold;
`;

const FooterText = styled.p`
  font-family: Arial, sans-serif;
  color: #C2CDDA;
  font-size: 13px;
  margin: 15px 0 35px;
`;

const FooterBottom = styled.p`
  border-top: 1px solid #FFFFFF25;
  padding-top: 20px;
  color: #AAB8C9;
  font-family: Arial, sans-serif;
  font-size: 11px;
`;


/* =====================================================
   5. EXPORT
===================================================== */

export default Home;
