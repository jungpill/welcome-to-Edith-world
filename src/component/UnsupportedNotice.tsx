import styled from "styled-components";
import Image from "next/image";
import Ling from "../assets/webp/링.webp";
import { unsupportedMedia } from "../styles/BreakPoints";

// 태블릿 미만(모바일) 화면에서만 CSS로 보여지는 안내 화면
const UnsupportedNotice = () => {
    return (
        <Overlay role="alertdialog" aria-labelledby="unsupported-title" aria-describedby="unsupported-desc">
            <Card>
                <Rings aria-hidden="true">
                    <RingImage src={Ling} alt="" />
                    <RingImage src={Ling} alt="" />
                </Rings>
                <Inner>
                    <Emoji aria-hidden="true">📱</Emoji>
                    <Title id="unsupported-title">모바일 화면은 아직 지원하지 않아요</Title>
                    <Desc id="unsupported-desc">
                        이 미니홈피는 태블릿(가로 768px 이상)이나 PC에서 볼 수 있어요.
                        <br />
                        더 큰 화면으로 다시 방문해 주세요!
                        <br/>
                        데스크탑에서 해당 화면이 보인다면, 브라우저를 전체 화면으로 확대하거나, 브라우저의 개발자 도구에서 화면 크기를 조정해 보세요.
                    </Desc>
                    <Badge>Today is... 😢 아쉬움</Badge>
                </Inner>
            </Card>
        </Overlay>
    );
};

export default UnsupportedNotice;

const Overlay = styled.div`
    display: none;

    @media ${unsupportedMedia} {
        position: fixed;
        inset: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
        box-sizing: border-box;
        background-image: linear-gradient(white 1px, transparent 1px),
                        linear-gradient(90deg, white 1px, transparent 1px);
        background-size: 20px 20px;
        background-color: rgb(193, 193, 193);
        font-size: 16px;
    }
`;

const Card = styled.div`
    position: relative;
    width: 100%;
    max-width: 360px;
    padding: 16px;
    box-sizing: border-box;
    background-color: skyblue;
    border: 2px dashed white;
    border-radius: 20px;
`;

const Rings = styled.div`
    position: absolute;
    top: -22px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 3rem;
    z-index: 1;
`;

const RingImage = styled(Image)`
    width: 34px;
    height: 42px;
    transform: rotate(90deg);
`;

const Inner = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 28px 20px 24px;
    background-color: white;
    border: 1px solid black;
    border-radius: 20px;
    text-align: center;
`;

const Emoji = styled.div`
    font-size: 44px;
    line-height: 1;
`;

const Title = styled.h1`
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #007aff;
    word-break: keep-all;
`;

const Desc = styled.p`
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.6;
    color: #333;
    word-break: keep-all;
`;

const Badge = styled.span`
    margin-top: 4px;
    padding: 6px 12px;
    border: 1px solid #add8e6;
    color: #87ceeb;
    font-size: 13px;
    font-weight: 700;
`;
