import styles from './Footer.module.css';
import Container from '../wrapper/Container';
import Section from '../wrapper/Section';
import Stack from '../wrapper/Stack';
import Logo from '../Logo';
import Text from '../textual/Text';
import Button from '../button/Button';


function Footer({ footerLink }) {

    return (
        <footer className={styles.footer}>
            <Section>
                <Container>
                    <Stack overflow={"hidden"} align="center" width={"100%"} direction="column">
                        <Logo />
                        <Text>You like my works?</Text>
                        {footerLink && (
                            <Button
                                href={footerLink.url}
                                target={footerLink.target || undefined}
                                transition={footerLink.target !== '_blank' && !footerLink.url?.startsWith('http')}
                            >
                                {footerLink.title}
                            </Button>
                        )}
                    </Stack>
                </Container>
            </Section>
        </footer>
    );
}

export default Footer;
