import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import profile from '../../data/profile.json';

export default function SocialLinks({ size = 20 }) {
  const { social, email } = profile;

  return (
    <div className="social-links">
      {social.github && (
        <a
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label="GitHub"
          title="GitHub"
        >
          <FaGithub size={size} />
        </a>
      )}
      {social.linkedin && (
        <a
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <FaLinkedin size={size} />
        </a>
      )}
      {social.twitter && (
        <a
          href={social.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label="Twitter"
          title="Twitter"
        >
          <FaTwitter size={size} />
        </a>
      )}
      {email && (
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label="Email"
          title={email}
        >
          <FiMail size={size} />
        </a>
      )}
    </div>
  );
}
