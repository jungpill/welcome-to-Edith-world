import styled from "styled-components";
import call from '../../assets/webp/icons8-전화-30.webp'
import email from '../../assets/webp/icons8-gmail-logo-30.webp'
import home from '../../assets/webp/icons8-집-50.webp'
import github from '../../assets/webp/icons8-github의-30.webp'
import { CgProfile } from "react-icons/cg";

const Info = () => {


    return(
        <InfoContainer>
            <InfoUl>
                <InfoLi><StyledImage src = {call.src} alt = '전화 아이콘'/> 010-4886-6647</InfoLi>
                <InfoLi><StyledImage src = {email.src} alt = '이메일 아이콘'/> wjdvlf99@naver.com</InfoLi>
                <InfoLi><StyledImage src = {home.src} alt = '집 아이콘'/> 경기도 안양시 만안구</InfoLi>
                <InfoLi><CgProfile style={{width: '20px', height: '20px', marginRight: '1%'}}/> 2001.10.09 (만 25세)</InfoLi>
            </InfoUl>
        </InfoContainer>
    )
}

export default Info

const InfoContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    justify-content: center;
`

const InfoUl = styled.ul`
    padding: 0;
`

const InfoLi = styled.li`
    display: flex;
    align-items: center;
    margin-bottom: 2%;
    list-style-type: none;
    font-weight: 600;
    font-size: 1rem;
`

const StyledImage = styled.img`
    width: 20px;
    height: 20px;
    margin-right: 1%;
`
