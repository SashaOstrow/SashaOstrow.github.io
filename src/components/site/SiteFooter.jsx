const ASSETS = 'https://sashaostrow.github.io';

export default function SiteFooter() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer__container">
        <div className="footer-right">
          <div className="h1">____________</div>
          <div className="footer-row">
            <div className="footer-actions">
              <a className="b1" href={`${ASSETS}/public/SashaOstrow_Resume.pdf`} target="_blank" rel="noreferrer">
                Resume
              </a>
              <div className="social-buttons">
                <a href="mailto:sostrow@uoregon.edu" className="icon-button">
                  <i className="fas fa-envelope"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/sasha-ostrow/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-button"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
              <div className="dino-container" data-track-hover="Dino">
                <div className="dino-text">Hello!</div>
                <div className="dino-image">
                  <img src={`${ASSETS}/public2/public1/my%20little%20dinour%202.png`} alt="Pixel dino" />
                </div>
              </div>
            </div>
          </div>
          <div className="footer-text"> © 2026 Sasha Ostrow</div>
        </div>

        <div className="footer-left">
          <div className="bubble-container">
            <img src={`${ASSETS}/public2/public1/speechBubble.png`} alt="Speech Bubble" />
            <div className="bubble-text">
              Find more about me at my Linkedin or Resume! If you’d like to reach out to me, send me an
              email!
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}