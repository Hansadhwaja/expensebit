import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Preview,
  Text,
} from "@react-email/components"

interface Props {
  resetLink: string
}

export default function ResetPasswordEmail({ resetLink }: Props) {
  return (
    <Html>
      <Head />

      <Preview>Reset your password</Preview>

      <Body>
        <Container>
          <Text>We received a request to reset your password.</Text>

          <Button href={resetLink}>Reset Password</Button>

          <Text>This link expires in 15 minutes.</Text>

          <Text>
            If you didn&apos;t request this, you can safely ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}
