import {
  Box,
  Paper,
  Typography,
  Divider,
  Skeleton,
  List,
  Tooltip,
  IconButton,
  Button,
} from '@mui/material';
import { FunctionComponent } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

type ListContainerProps = {
  isLoading: boolean;
  isErrorLoadingItems: boolean;
  loadingErrorMessage?: string;
  items?: string[];
  emptyItemsText: string;
  createButtonText: string;
  title: string;
  onDeleteItem: (item: string) => void;
  onEditItem: (item: string) => void;
  onCreateItem: VoidFunction;
};

const gridAreas = {
  xs: `'className actions'`,
};

const gridColumns = {
  xs: `4fr 1fr`,
};

export const ListContainer: FunctionComponent<ListContainerProps> = ({
  isLoading,
  isErrorLoadingItems,
  loadingErrorMessage,
  items,
  onDeleteItem,
  onEditItem,
  onCreateItem,
  title,
  emptyItemsText,
  createButtonText,
}) => {
  if (!isLoading && items === undefined) {
    throw new Error(
      'The items cannot be null if the loading process is finished.',
    );
  }

  return (
    <Box>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Typography sx={{ color: 'primary.dark', mb: 2 }} variant="h5">
            {title}
          </Typography>
          <Divider />
          {isLoading ? (
            <Skeleton />
          ) : isErrorLoadingItems ? (
            <Typography>{loadingErrorMessage}</Typography>
          ) : items!.length === 0 ? (
            <Box
              sx={{
                p: 3,
              }}
            >
              <Typography align="center" variant="h6">
                {emptyItemsText}
              </Typography>
            </Box>
          ) : (
            <List>
              {items!.map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: 'grid',
                    gridTemplateAreas: gridAreas,
                    gridTemplateColumns: gridColumns,
                    alignItems: 'center',
                  }}
                >
                  <Box gridArea="className">
                    <Typography>{item}</Typography>
                  </Box>
                  <Box gridArea="actions">
                    <Tooltip title="Delete class">
                      <IconButton
                        aria-label="Delete class"
                        size="small"
                        onClick={() => {
                          onDeleteItem(item);
                        }}
                      >
                        <DeleteForeverIcon fontSize="inherit" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit class">
                      <IconButton
                        aria-label="Edit class"
                        size="small"
                        onClick={() => {
                          onEditItem(item);
                        }}
                      >
                        <EditIcon fontSize="inherit" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              ))}
            </List>
          )}
          <Divider />
          <Box textAlign="center">
            <Button
              endIcon={<AddIcon />}
              sx={{ mt: 2 }}
              variant="contained"
              onClick={() => {
                onCreateItem();
              }}
            >
              {createButtonText}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
