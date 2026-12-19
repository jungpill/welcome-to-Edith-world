import styled from "styled-components"
import ProfileImageWrapper from './ProfileImage'
import Info from "./Info"
import EmotionDropdown from "../Dropdown"
import { tabletPortraitMedia } from "../../styles/BreakPoints"

const MyProfile = () => {

    return(
        <MyProfileContainer>
            <Wrapper>
            <ProfileImageWrapper/>
            <Details>
                <EmotionDropdown/>
                <Info/>
            </Details>
            </Wrapper>
        </MyProfileContainer>
    )
}

export default MyProfile

const MyProfileContainer = styled.div`
    display: flex;
    width: 90%;
    height: 90%;
    background-color: white;
    border: 2px solid skyblue;
    border-radius: 20px;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;

    @media ${tabletPortraitMedia} {
        width: 95%;
        height: calc(100% - 2.6rem);
    }
`

const Wrapper = styled.div`
    display: flex;
    width: 90%;
    height: 95%;
    background-color: white;
    border-radius: 25px;
    padding: 10px;
    align-items: center;
    flex-direction: column;

    /* 세로 패드: 사진(왼쪽) + 정보(오른쪽) 가로형 카드 */
    @media ${tabletPortraitMedia} {
        flex-direction: row;
        gap: 1.5rem;
        height: 100%;
        box-sizing: border-box;
    }
`

/* 데스크톱에서는 레이아웃에 영향 없음(display: contents) */
const Details = styled.div`
    display: contents;

    @media ${tabletPortraitMedia} {
        display: flex;
        flex: 1;
        min-width: 0;
        flex-direction: column;
        justify-content: center;
    }
`
