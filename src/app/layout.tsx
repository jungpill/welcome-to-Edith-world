import './globals.css'
import styled from "styled-components";
import type { Metadata } from "next";
import Ling from '../assets/webp/링.webp'
import Tab from "../component/Tab";
import MusicBar from "../component/MusicBar";
import DownloadButton from "../component/DownloadButton";
import Image from "next/image";
import StyledComponentsRegistry from "@/utils/StyledComponentsRegistry";
import MyProfile from "@/component/myProfile/MyProfile";
import Header from '@/component/myProfile/Header'
import UnsupportedNotice from '@/component/UnsupportedNotice'
import { unsupportedMedia, tabletPortraitMedia } from '@/styles/BreakPoints'

export const metadata: Metadata = {
    // URL이 변경될 때마다 업데이트되는 메타데이터의 기본 URL을 설정 
    // 이는 SEO 및 소셜 미디어 공유에 도움이 됨
    // SEO영향이라기 보단 데이터를 정확히 읽도록 보장
    metadataBase: new URL('https://portfolio-migration-next.vercel.app/'),
    title: {
        default: '박지윤 포트폴리오',
        template: '%s | 박지윤 포트폴리오',
    },
    description: '싸이월드를 오마주해 만든 포트폴리오 입니다.',

    //“이 페이지의 대표 URL은 이거다”를 선언해서 
    // 중복/분산된 평가(링크/신호)를 한 URL로 모으는 역할을 함. 
    // SEO플러스 라기보단 마이너스 방지를 위함
    alternates: {
        canonical: "/",
        languages: { ko: "/ko", en: "/en" },
    },

    robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

    openGraph: {
        type: "website",
        url: "/",
        title: "렛츠고 | Frontend Developer Portfolio",
        description: "프로젝트, 기술 스택, 경력/활동, 연락처",
        siteName: "렛츠고 포트폴리오",
        images: [
        { url: "/og.png", width: 1200, height: 630, alt: "렛츠고 포트폴리오" },
        ],
        locale: "ko_KR",
    },

    icons: {
        icon: "/favicon.ico",
    },

    verification: {
        google: "GOOGLE_SITE_VERIFICATION_CODE",
    },

    keywords: ["web developer", "frontend developer", "react", "nextjs", "typescript", "javascript", "html", "css", "styled-components", "portfolio", "박지윤"],
}

const Layout = ({ children }: { readonly children: React.ReactNode }) => {

    return(
        <html lang="ko">
        <body>
        
         <StyledComponentsRegistry>
        <UnsupportedNotice/>
        <LayoutContainer>
            <DownloadButton/>
            <MusicBar/>
            <ContentContainer>
            <ProfileLayout>
                <Header/>
                <MyProfile/>
            </ProfileLayout>
            <Spine>
                {['20%', '25%', '70%', '75%'].map((pos) => (
                    <LingImage key={pos} src={Ling} alt="Ling" style={{ '--pos': pos } as React.CSSProperties} />
                ))}
            </Spine>
                <RightPanelArea>
                    <BackGroundgray>
                        <ScrollArea>
                            {children}
                        </ScrollArea>
                    </BackGroundgray>
                    <Tab/>
                </RightPanelArea>
            
            </ContentContainer>
        </LayoutContainer>
        </StyledComponentsRegistry> 
        </body>
        </html>
    )
}

export default Layout


const LayoutContainer = styled.div`
    display: flex;
    position: relative;
    height: 100dvh;
    width: 100vw;
    min-width: 1200px;
    background-image: linear-gradient(white 1px, transparent 1px), 
                    linear-gradient(90deg, white 1px, transparent 1px);
    background-size: 20px 20px;
    background-color: rgba(193, 193, 193) ;
    align-items: center;
    justify-content: center;

    /* 태블릿(패드)까지는 같은 UI를 유지하며 축소 */
    @media(max-width: 1399px) {
        min-width: 768px;
    }

    /* 세로 패드: 위쪽은 뮤직바·이력서 버튼 자리, 나머지는 여백을 균등하게 */
    @media ${tabletPortraitMedia} {
        padding: 6rem 1.5rem 1.5rem;
        box-sizing: border-box;
    }

    /* 모바일에서는 안내 화면만 보이도록 본 화면 숨김 */
    @media ${unsupportedMedia} {
        display: none;
    }
`

const ContentContainer = styled.div`
    display: flex;
    position: relative;
    border: 2px dashed white;
    border-radius: 20px;
    
    align-items: center;
    justify-content: center;
    padding: 20px;
    width: 85%;
    height: 97%;
    background-color: skyblue;
    box-sizing: border-box;

    @media(max-width: 1399px) {
        height: 90%;
    }

    /* 태블릿: 오른쪽 탭/뮤직바 자리를 남기고 왼쪽으로 붙임 */
    @media(max-width: 1199px) {
        width: calc(100% - 7.5rem);
        margin-right: 5.5rem;
        padding: 14px;
    }

    /* 세로 패드: 다이어리(좌우) 대신 한 장짜리 페이지로 */
    @media ${tabletPortraitMedia} {
        flex-direction: column;
        width: 100%;
        height: 100%;
        margin: 0;
    }
`

const BackGroundgray = styled.div`
    position: relative;
    height: 100%;
    width: 100%;
    border-radius: 30px;
    background-color: #F2F2F2;
    border: 1px solid black;
    overflow: hidden;

    /* 세로 패드: 위 프로필 영역과 이어지는 하나의 패널 아래쪽 */
    @media ${tabletPortraitMedia} {
        flex: 1;
        min-height: 0;
        height: auto;
        border-top: none;
        border-radius: 0 0 30px 30px;
        box-sizing: border-box;
    }
`

const RightPanelArea = styled.div`
    display: flex;
    position: relative;
    height: 100%;
    width: 70%;
    align-items: center;

    @media(max-width: 1399px) {
        width: auto;
        flex: 1;
        min-width: 0;
    }

    /* 세로 패드: 탭을 콘텐츠 위 가로 메뉴로 */
    @media ${tabletPortraitMedia} {
        width: 100%;
        min-height: 0;
        flex-direction: column-reverse;
        align-items: stretch;
    }
`

const ScrollArea = styled.div`
    display: flex;
    box-sizing: border-box;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    flex-direction: column;
    overflow-y: auto;
    padding: 0.75rem;

    &::-webkit-scrollbar {
        width: 0px;
    }
`

const ProfileLayout = styled.div`
    display: flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    border: 1px solid black;
    border-radius: 30px;
    width: 28%;
    height: 100%;
    padding: 0.75rem;
    background-color: #F2F2F2;
    flex-direction: column;
    position: relative;

    @media(max-width: 1399px) {
        width: 34%;
        min-width: 0;
        flex-shrink: 0;
    }

    @media(max-width: 1023px) {
        width: 40%;
    }

    /* 세로 패드: 하나의 패널 위쪽 */
    @media ${tabletPortraitMedia} {
        width: 100%;
        height: 28%;
        justify-content: flex-end;
        padding-bottom: 0;
        border-bottom: none;
        border-radius: 30px 30px 0 0;
    }
`

/* 프로필과 오른쪽 패널 사이의 경계선. 링이 항상 두 패널 사이에 오도록 기준점 역할 */
const Spine = styled.div`
    position: relative;
    align-self: stretch;
    width: 0;
    flex-shrink: 0;
    z-index: 999;

    /* 세로 패드: 한 페이지 레이아웃이라 링 불필요 */
    @media ${tabletPortraitMedia} {
        display: none;
    }
`

const LingImage = styled(Image)`
    position: absolute;
    top: var(--pos);
    left: -1.5rem;
    width: 3rem;
    height: 3.7rem;
    z-index: 999;
`
