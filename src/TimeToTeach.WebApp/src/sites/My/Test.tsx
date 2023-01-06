import {
  Button,
  Container,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { blue } from '@mui/material/colors';

import { ContentContainer } from '../../components/Container/ContentContainer';

export const TesterPage = () => {
  return (
    <ContentContainer>
      <Grid direction="column" spacing={3} container>
        <Grid item>
          <Paper elevation={3}>
            <Container sx={{ pt: 3, pb: 3 }}>
              <Typography sx={{ color: blue[800] }} variant="h5">
                German
              </Typography>
              <List>
                <ListItemButton>
                  <ListItemText primary="class 6b" />
                </ListItemButton>
                <ListItemButton>
                  <ListItemText primary="class 7b" />
                </ListItemButton>
                <ListItemButton>
                  <ListItemText primary="Class 8c " />
                </ListItemButton>
              </List>
              <Button endIcon={<AddIcon />} variant="contained">
                Add Class
              </Button>
            </Container>
          </Paper>
        </Grid>
        <Grid item>
          <Paper elevation={3}>
            <Container sx={{ pt: 3, pb: 3 }}>
              <Typography sx={{ color: blue[800] }} variant="h5">
                Class Name 2
              </Typography>
              <List>
                <ListItemButton>
                  <ListItemText primary="German" />
                </ListItemButton>
                <ListItemButton>
                  <ListItemText primary="English" />
                </ListItemButton>
                <ListItemButton>
                  <ListItemText primary="Math" />
                </ListItemButton>
              </List>
              <Button endIcon={<AddIcon />} variant="contained">
                Add Course
              </Button>
            </Container>
          </Paper>
        </Grid>
      </Grid>
    </ContentContainer>
  );
};
