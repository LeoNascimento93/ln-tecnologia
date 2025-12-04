import React from "react";
import { Container, Box, Typography, Avatar, Paper, Link } from "@mui/material";
import logo from "../../assets/logo.png";
import * as styles from "./styles";

export const Contato: React.FC = () => {
  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper sx={styles.card}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar src={logo} alt="LN" sx={{ width: 72, height: 72 }} />
          <Box>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              LN Tecnologia
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Soluções em informática para você e sua empresa
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Telefone
          </Typography>
          <Typography variant="body2">(38) 99951-6782</Typography>

          <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: 600 }}>
            Endereço
          </Typography>
          <Typography variant="body2">
            Rua Minervino Gomes Ornelas, n 139, Primavera 1, Arinos-MG
          </Typography>

          <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: 600 }}>
            Email
          </Typography>
          <Link href="mailto:lntecnologia2025@gmail.com">
            lntecnologia2025@gmail.com
          </Link>
        </Box>
      </Paper>
    </Container>
  );
};

export default Contato;
