import styled from 'styled-components'
import Image from 'next/image';
import miniroomImage from "../assets/main_miniroom.gif";
import { tabletPortraitMedia } from "../styles/BreakPoints";

export const metadata = {
    title: '박지윤 포트폴리오',
    description: '싸이월드를 오마주해 만든 포트폴리오 입니다.',
    keywords: ['web developer', 'frontend developer', 'react', 'nextjs', 'typescript', 'javascript', 'html', 'css', 'styled-components', 'portfolio', '박지윤'],
}

const Page = () => {

    const text = "안녕하세요 제 이름은 박지윤입니다 ㅎㅎㅎㅎㅎㅎ.";

    return(
        <BodyContainer>
            <TextContainer aria-label={text}>
                {Array.from(text).map((char, index) => (
                    <Letter
                        key={index}
                        style={{
                            ['--d' as any]: `${index * 50}ms`, // 한 글자씩 딜레이
                            fontSize: '1.45rem',
                            fontWeight: '700',
                        }}
                    >
                        {char === " " ? "\u00A0" : char}
                    </Letter>
                ))}
            </TextContainer>

            <MainImage src={miniroomImage} alt="싸이월드 미니룸 일러스트"/>

            <BalloonWrap>
                <Balloon>
                  할 수 있다 화이팅!!
                </Balloon>
            </BalloonWrap>
        </BodyContainer>
    )
}

export default Page

const BodyContainer = styled.div`
    display: flex;
    width: 95%;
    height: 90%;
    background-color: white;
    border: 2px solid skyblue;
    border-radius: 20px;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    margin-left: 1%;
    padding-bottom: .8rem;
    position: relative;
    box-sizing: border-box;

    /* 페이지 전체 등장(기존 BodyContainer motion 효과 대체) */
    opacity: 0;
    transform: translateX(40px);
    animation: pageIn 0.5s ease forwards;

    @keyframes pageIn {
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`

const MainImage = styled(Image)`
    width: 90%;
    height: 85%;
    margin-top: 2%;

    /* 세로 모드 패드: 잘리거나 늘어나지 않게 원본 비율 유지 */
    @media ${tabletPortraitMedia} {
        width: 95%;
        height: auto;
        margin-top: 1.5rem;
    }
`

const TextContainer = styled.div`
    display: inline-block;
`

const Letter = styled.h1`
    display: inline-block;
    opacity: 0;
    transform: translateY(5px);
    animation: letterIn 0.5s ease forwards;
    animation-delay: var(--d);
    margin: 0 0 0 0;

    @keyframes letterIn {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`

const BalloonWrap = styled.div`
    opacity: 0;
    animation: balloonIn 1s ease forwards;

    @keyframes balloonIn {
        to {
            opacity: 1;
        }
    }
`

const Balloon = styled.p`
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    background: white;
    color: black;
    padding: 10px;
    border-radius: 12px;
    width: 10rem;
    height: 2rem;
    font-size: 1rem;
    font-weight: 500;
    text-align: center;
    top: 41%;
    right: 10%;
    white-space: pre-wrap;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.15),
                0px -4px 10px rgba(0, 0, 0, 0.10),
                4px 0px 10px rgba(0, 0, 0, 0.10),
                -4px 0px 10px rgba(0, 0, 0, 0.10);

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 20px;
    width: 0;
    height: 0;
    border: 10px solid transparent;
    border-top: 10px solid white;
  }
`;