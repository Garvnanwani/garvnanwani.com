import type { IconType } from 'react-icons'
import {
  FaDev,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter
} from 'react-icons/fa'

export const socials: { label: string; href: string; icon: IconType }[] = [
  {
    label: 'Twitter',
    href: 'https://twitter.com/garvnanwani',
    icon: FaTwitter
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/garvnanwani/',
    icon: FaLinkedin
  },
  { label: 'GitHub', href: 'https://github.com/Garvnanwani', icon: FaGithub },
  { label: 'DEV', href: 'https://dev.to/garvnanwani', icon: FaDev },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/garv_nanwani/',
    icon: FaInstagram
  }
]

export const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' }
]
