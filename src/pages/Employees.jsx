import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Stack,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import AddEditEmployeeModal from "./AddEditEmployee";

export default function Employees() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);

  useEffect(() => {
    const localData = localStorage.getItem("employees");

    if (localData) {
      setEmployees(JSON.parse(localData));
    } else {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          setEmployees(data);
          localStorage.setItem("employees", JSON.stringify(data));
        })
        .catch((err) => console.error("Failed to fetch users:", err));
    }
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("employees", JSON.stringify(data));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleMenuOpen = (event, row) => {
    setMenuAnchor(event.currentTarget);
    setSelectedRow(row);
  };

  const handleMenuClose = () => setMenuAnchor(null);

  const handleAdd = () => {
    setEditEmployee(null);
    setModalOpen(true);
  };

  const handleEdit = (row) => {
    setEditEmployee(row);
    setModalOpen(true);
    handleMenuClose();
  };

  const handleSave = (employeeData) => {
    let updated;
    const exists = employees.find((e) => e.id === employeeData.id);
    if (exists) {
      updated = employees.map((e) =>
        e.id === employeeData.id ? employeeData : e
      );
    } else {
      updated = [employeeData, ...employees];
    }
    setEmployees(updated);
    saveToLocalStorage(updated);
  };

  const handleDelete = (row) => {
    setDeleteModalOpen(true);
    handleMenuClose();
  };

  const columns = [
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      sortable: false,
      filterable: false,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <IconButton size="small" onClick={(e) => handleMenuOpen(e, params.row)}>
          <MoreVertIcon fontSize="small" />
        </IconButton>
      ),
    },
    { field: "id", headerName: "ID", width: 150 },
    { field: "name", headerName: "Name", width: 180 },
    { field: "username", headerName: "Username", width: 150 },
    { field: "email", headerName: "Email", width: 200 },
    { field: "phone", headerName: "Phone", width: 180 },
    {
      field: "city",
      headerName: "City",
      width: 150,
      renderCell: (params) => params?.address?.city || "",
    },
    {
      field: "suite",
      headerName: "Suite",
      width: 120,
      renderCell: (params) => params?.address?.suite || "",
    },
    {
      field: "zipcode",
      headerName: "Zipcode",
      width: 130,
      renderCell: (params) => params?.address?.zipcode || "",
    },
    {
      field: "companyName",
      headerName: "Company Name",
      width: 180,
      renderCell: (params) => params?.company?.name || "",
    },
    {
      field: "catchPhrase",
      headerName: "Catch Phrase",
      width: 220,
      renderCell: (params) => params?.company?.catchPhrase || "",
    },
    {
      field: "bs",
      headerName: "BS",
      width: 200,
      renderCell: (params) => params?.company?.bs || "",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        mb={3}
      >
        <TextField
          size="small"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 250 }}
        />
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            onClick={handleAdd}
            sx={{
              backgroundColor: "#704a67",
              "&:hover": { backgroundColor: "#835b79" },
              borderRadius: "8px",
              minWidth: 150,
            }}
          >
            Add Employee
          </Button>

          <Button
            variant="contained"
            onClick={logout}
            sx={{
              backgroundColor: "#b15f9c",
              "&:hover": { backgroundColor: "#c471b0" },
              borderRadius: "8px",
              minWidth: 120,
            }}
          >
            Logout
          </Button>
        </Stack>
      </Stack>

      <div className="bg-white p-4 rounded-xl shadow-lg">
        <div style={{ height: 600, width: "100%" }}>
          <DataGrid
            rows={filteredEmployees}
            columns={columns}
            pagination
            pageSizeOptions={[5, 10]}
            initialState={{
              pagination: { paginationModel: { pageSize: 5, page: 0 } },
            }}
            getRowId={(row) => row.id}
            rowHeight={90}
            sx={{
              "& .MuiDataGrid-cell": {
                display: "flex",
                alignItems: "center",
                justifyContent: "start",
              },
            }}
          />
        </div>
      </div>

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleEdit(selectedRow)}>
          <ListItemIcon sx={{ color: "#267829ff", minWidth: 36 }}>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleDelete(selectedRow)}>
          <ListItemIcon sx={{ color: "#ad3c49ff", minWidth: 36 }}>
            <DeleteIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {deleteModalOpen && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box sx={{ bgcolor: "white", p: 4, borderRadius: 2, minWidth: 300 }}>
            <Typography mb={2}>
              Are you sure you want to delete {selectedRow?.name}?
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
              <Button
                variant="outlined"
                onClick={() => setDeleteModalOpen(false)}
                sx={{
                  color: "#704a67",
                  borderColor: "#704a67",
                  "&:hover": {
                    backgroundColor: "#835b79",
                    color: "white",
                    borderColor: "#835b79",
                  },
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  const updatedEmployees = employees.filter(
                    (e) => e.id !== selectedRow.id
                  );
                  setEmployees(updatedEmployees);
                  localStorage.setItem(
                    "employees",
                    JSON.stringify(updatedEmployees)
                  );
                  setDeleteModalOpen(false);
                  setSelectedRow(null);
                }}
                sx={{
                  backgroundColor: "#704a67",
                  "&:hover": { backgroundColor: "#835b79" },
                }}
              >
                Delete
              </Button>
            </Box>
          </Box>
        </Box>
      )}

      <AddEditEmployeeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        employee={editEmployee}
        onSave={handleSave}
      />
    </div>
  );
}
