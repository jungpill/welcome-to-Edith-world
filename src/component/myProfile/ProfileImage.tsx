import styled from "styled-components";
import image from '../../assets/jy_profile.png'
import { tabletPortraitMedia } from '../../styles/BreakPoints'

const ProfileImage = () => {

    return(
        <ProfileImageWrapper>
            <StyledImage src = {image.src} alt = '박지윤 프로필 사진'/>
        </ProfileImageWrapper>
    )
}

export default ProfileImage

const ProfileImageWrapper = styled.div`
    width: 100%;
    height: 60%;

     @media(max-width: 1200px) {
        height: 50%;
    }

    @media ${tabletPortraitMedia} {
        width: auto;
        height: 100%;
        aspect-ratio: 3 / 4;
        flex-shrink: 0;
    }
`

const StyledImage = styled.img`
    width: 100%;
    height: 100%;
    border-radius: 20px;
    object-fit: cover;

`