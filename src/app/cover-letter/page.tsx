import styled from "styled-components";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "자기소개",
    description: "박지윤의 성격, 문제 해결 경험, 성장 과정이 담긴 자기소개 페이지입니다.",
    alternates: {
        canonical: "/cover-letter",
    },
    openGraph: {
        title: "자기소개 | 박지윤 포트폴리오",
        description: "성격, 경험, 성장 과정",
        url: "/cover-letter",
    },
}

const CoverLetter = () => {
  return (
    <CoverLetterContainer as="article" aria-labelledby="coverletter-title">
      {/* 접근성 향상을 위한 숨겨진 페이지 제목 */}
      <SrOnly as="h1" id="coverletter-title">
        자기소개
      </SrOnly>

      <CoverLetterWrapper>

         {/* 섹션 1 */}
        <section aria-labelledby="sec-half">
          <Title as="h2" id="sec-half">
            이야기를 좋아하는 사람에서, 콘텐츠의 가능성을 발견하는 사람으로
          </Title>

          <Paragraph>
            어릴 적 집에는 장난감보다 책이 더 많았습니다. 다섯 살 때부터 초등학교 3학년까지 매주 세네 권의 책을 빌려 읽는 도서 대여 서비스를 이용했고, 초등학교 6학년까지는 독서토론·논술 학습도 꾸준히 받았습니다. 작가인 어머니와 문예창작을 전공한 언니 덕분에 집에는 늘 책이 넘쳐났지만, 어린 시절의 저에게 독서는 그다지 자발적인 활동이 아니었습니다. 부모님의 뜻으로 시작한 독서는 때때로 숙제처럼 느껴졌고, 책을 읽는 시간보다 도서관이나 놀이터에서 보내는 시간이 더 즐거웠습니다.
            책과 이야기를 새로운 시선으로 바라보게 된 것은 스무 살 봄이었습니다. 코로나19로 대학 생활에 대한 기대가 무너지고, 친구들과의 만남조차 화면 너머로만 가능했던 시기였습니다. 대학에서 처음 접한 희곡 분석과 감상문 작성은 낯설고 어려웠습니다. 그러던 중 언니가 대학 시절 작성했던 소설 서평을 읽게 되었고, 글 속에서 언급된 인물과 사건이 궁금해 자연스럽게 원작 소설을 찾아 읽기 시작했습니다. 그때 책은 상상력을 제한하는 매체가 아니라 제가 경험하지 못한 세계와 인물의 삶을 상상하게 하는 매체라는 사실을 깨달았습니다.
            이후 작품을 읽는 데 그치지 않고, 사람들이 왜 특정 작품에 매력을 느끼고 어떤 경험을 통해 콘텐츠를 소비하는지에도 관심을 갖게 되었습니다. 같은 작품을 접하더라도 사람마다 기억하는 장면과 받아들이는 감정이 다르다는 점은 늘 흥미로웠습니다. 이러한 관심은 영화와 공연, 출판 등 다양한 문화예술 분야로 확장되었고, 콘텐츠 자체의 완성도뿐 아니라 그것이 사람들에게 전달되고 소비되는 과정에도 주목하게 되었습니다.
            특히 출판사 안전가옥과 함께한 서울국제도서전 및 팝업스토어 경험은 이러한 관심을 구체적인 업무 경험으로 연결하는 계기가 되었습니다. 독자들에게 작품을 소개하고 취향과 관심사에 맞는 책을 추천하면서, 콘텐츠의 매력을 어떤 방식으로 전달하느냐에 따라 소비자의 관심이 달라질 수 있다는 사실을 경험했습니다. 장르소설에 익숙하지 않은 방문객에게는 일상적인 경험에 빗대어 작품의 세계관을 설명하고, 독자가 자신의 감정이나 경험과 연결할 수 있는 작품을 제안하기도 했습니다.
            이 과정에서 콘텐츠를 만드는 사람과 소비하는 사람 사이에는 단순한 정보 전달 이상의 연결이 필요하다는 것을 배웠습니다. 저는 이제 이야기를 좋아하는 사람을 넘어, 좋은 콘텐츠가 더 많은 사람에게 발견되고 소비될 수 있는 방법을 고민하는 사람이 되고 싶습니다.
          </Paragraph>
        </section>

        {/* 섹션 2 */}
        <section aria-labelledby="sec-effort">
          <Title as="h2" id="sec-effort">
          성격의 장단점
          </Title>

          <Paragraph>
          저의 장점은 문제를 그냥 넘기지 않고 원인을 끝까지 파악하려는 태도입니다. 업무를 수행할 때 단
          순히 눈앞의 문제만 해결하기보다, 왜 문제가 발생했는지와 다시 발생하지 않으려면 어떤 구조가 필
          요한지를 고민합니다. 실제로 회사에서 서버 운영과 클라우드 리소스 관리의 문제를 발견했을 때도 
          비용, 보안, 운영 측면에서 원인을 정리하고 개선 방향을 제안하며 업무 영역을 확장한 경험이 있습
          니다.
          </Paragraph>

          <Paragraph>
          반면 문제를 깊게 파악하려는 성향 때문에 초반 분석에 시간을 많이 쓰는 경우가 있습니다. 실제로 
          인수인계 문서가 없는 서버 환경의 구조를 파악하는 과정에서 분석에 시간이 필요했고, 이러한 진행 
          상황을 충분히 공유하지 않아 업무가 지연되는 것으로 오해받은 적이 있습니다. 이후 파악한 내용을 
          문서화해 둔 자료를 공유하며 오해를 풀었고, 최근에는 문제의 우선순위를 먼저 정하고 즉시 조치가 
          필요한 부분과 장기적으로 개선할 부분을 나누어 업무를 진행하고 있습니다. 이를 통해 깊이 있는 
          분석과 빠른 실행 사이의 균형을 맞추고자 합니다
          </Paragraph>
        </section>

      </CoverLetterWrapper>
    </CoverLetterContainer>
  );
};

export default CoverLetter;

const CoverLetterContainer = styled.article`
  display: flex;
  width: 95%;
  height: 90%;
  background-color: white;
  border: 2px solid skyblue;
  border-radius: 20px;
  align-items: center;
  flex-direction: column;
  margin-left: 1%;
  padding-bottom: 0.8rem;
  overflow-y: scroll;
  box-sizing: border-box;

  &::-webkit-scrollbar {
    width: 0px;
  }

  opacity: 0;
  transform: translateX(40px);
  animation: pageIn 0.5s ease forwards;

  @keyframes pageIn {
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;

const CoverLetterWrapper = styled.div`
  display: flex;
  margin-left: 4%;
  flex-direction: column;
  width: 95%;
  height: 100%;
`;

/* 시각적으로 숨기되 스크린리더에서 읽히는 텍스트 */
const SrOnly = styled.span`
  position: absolute;
  left: -9999px;
  top: auto;
  width: 1px;
  height: 1px;
  overflow: hidden;
`;

const Title = styled.h2`
  font-weight: 600;
  line-height: 2rem;
  font-size: 1.2rem;
  margin: 5% 0 2% 0;
  color: #007aff;
`;

/* 본문 문단 */
const Paragraph = styled.p`
  font-weight: 600;
  line-height: 2rem;
  font-size: 1rem;
  width: 95%;

  overflow-wrap: anywhere;
  white-space: normal;
  text-align: left;

  margin: 0;

  /* 문단 간격 */
  & + & {
    margin-top: 1rem;
  }
`;