import React, { useState } from 'react';
import {
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Collapse,
  IconButton,
  useTheme,
  useMediaQuery,
  Stack,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

interface MobileSearchFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
  placeholder?: string;
  statusOptions?: Array<{ value: string; label: string }>;
  showAdvanced?: boolean;
  onAdvancedToggle?: () => void;
}

const MobileSearchFilter: React.FC<MobileSearchFilterProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onClearFilters,
  placeholder = "Search...",
  statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ],
  showAdvanced = false,
  onAdvancedToggle,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [expanded, setExpanded] = useState(false);

  const handleExpandToggle = () => {
    setExpanded(!expanded);
    if (onAdvancedToggle) {
      onAdvancedToggle();
    }
  };

  const hasActiveFilters = searchTerm !== '' || statusFilter !== 'all';

  if (!isMobile) {
    // Desktop layout
    return (
      <Paper
        sx={{
          p: 3,
          mb: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 3,
          flexWrap: 'wrap',
          borderRadius: 3,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <TextField
          placeholder={placeholder}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
          sx={{
            minWidth: 200,
            flex: 1,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
            },
          }}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            sx={{ borderRadius: 2 }}
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        
        <Button
          variant="outlined"
          startIcon={<FilterIcon />}
          onClick={onClearFilters}
          sx={{ borderRadius: 2 }}
        >
          Clear
        </Button>
      </Paper>
    );
  }

  // Mobile layout
  return (
    <Paper
      sx={{
        mb: 3,
        borderRadius: 3,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}
    >
      {/* Main Search Bar */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <TextField
            placeholder={placeholder}
            variant="outlined"
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: searchTerm && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => onSearchChange('')}
                    sx={{ p: 0.5 }}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                minHeight: 44,
              },
            }}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <IconButton
            onClick={handleExpandToggle}
            sx={{
              color: hasActiveFilters ? 'primary.main' : 'text.secondary',
              minWidth: 44,
              minHeight: 44,
            }}
          >
            {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <Box sx={{ mb: 2 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {searchTerm && (
                <Chip
                  label={`Search: "${searchTerm}"`}
                  onDelete={() => onSearchChange('')}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              )}
              {statusFilter !== 'all' && (
                <Chip
                  label={`Status: ${statusOptions.find(opt => opt.value === statusFilter)?.label}`}
                  onDelete={() => onStatusChange('all')}
                  size="small"
                  color="secondary"
                  variant="outlined"
                />
              )}
            </Stack>
          </Box>
        )}
      </Box>

      {/* Collapsible Advanced Filters */}
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <Box sx={{ p: 2, pt: 0, borderTop: '1px solid', borderColor: 'divider' }}>
          <Stack spacing={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status Filter</InputLabel>
              <Select
                label="Status Filter"
                value={statusFilter}
                onChange={(e) => onStatusChange(e.target.value)}
                sx={{ borderRadius: 2, minHeight: 44 }}
              >
                {statusOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <Button
              variant="outlined"
              startIcon={<FilterIcon />}
              onClick={onClearFilters}
              fullWidth
              sx={{ borderRadius: 2, minHeight: 44 }}
            >
              Clear All Filters
            </Button>
          </Stack>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default MobileSearchFilter;
