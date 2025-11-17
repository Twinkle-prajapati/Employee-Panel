import { useEffect } from "react";
import { Box, Button, Grid, Modal, TextField, Typography } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  username: yup.string().required("Username is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  city: yup.string().required("City is required"),
  suite: yup.string().required("Suite is required"),
  zipcode: yup.string().required("Zipcode is required"),
  companyName: yup.string().required("Company name is required"),
  catchPhrase: yup.string().required("Catch phrase is required"),
  bs: yup.string().required("BS is required"),
});

export default function AddEditEmployeeModal({
  open,
  onClose,
  employee,
  onSave,
}) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (employee) {
      reset({
        name: employee.name || "",
        username: employee.username || "",
        email: employee.email || "",
        phone: employee.phone || "",
        city: employee.address?.city || "",
        suite: employee.address?.suite || "",
        zipcode: employee.address?.zipcode || "",
        companyName: employee.company?.name || "",
        catchPhrase: employee.company?.catchPhrase || "",
        bs: employee.company?.bs || "",
      });
    } else {
      reset({
        name: "",
        username: "",
        email: "",
        phone: "",
        city: "",
        suite: "",
        zipcode: "",
        companyName: "",
        catchPhrase: "",
        bs: "",
      });
    }
  }, [employee]);

  const onSubmit = (data) => {
    const employeeData = {
      id: employee ? employee.id : Date.now(),
      name: data.name,
      username: data.username,
      email: data.email,
      phone: data.phone,
      address: { city: data.city, suite: data.suite, zipcode: data.zipcode },
      company: {
        name: data.companyName,
        catchPhrase: data.catchPhrase,
        bs: data.bs,
      },
    };
    onSave(employeeData);
    onClose();
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "95%", sm: "75%", md: 600 },
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 3,
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <Typography variant="h6" mb={3} fontWeight="bold" color="#835b79">
          {employee ? "Edit Employee" : "Add Employee"}
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid item size={{ xs: 6 }}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Name"
                    fullWidth
                    size="small"
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="username"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Username"
                    fullWidth
                    size="small"
                    error={!!errors.username}
                    helperText={errors.username?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Email"
                    fullWidth
                    size="small"
                    error={!!errors.email}
                    helperText={errors.email?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Phone"
                    fullWidth
                    size="small"
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="City"
                    fullWidth
                    size="small"
                    error={!!errors.city}
                    helperText={errors.city?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="suite"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Suite"
                    fullWidth
                    size="small"
                    error={!!errors.suite}
                    helperText={errors.suite?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="zipcode"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Zipcode"
                    fullWidth
                    size="small"
                    error={!!errors.zipcode}
                    helperText={errors.zipcode?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="companyName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Company Name"
                    fullWidth
                    size="small"
                    error={!!errors.companyName}
                    helperText={errors.companyName?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="catchPhrase"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Catch Phrase"
                    fullWidth
                    size="small"
                    error={!!errors.catchPhrase}
                    helperText={errors.catchPhrase?.message}
                  />
                )}
              />
            </Grid>

            <Grid item size={{ xs: 6 }}>
              <Controller
                name="bs"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="BS"
                    fullWidth
                    size="small"
                    error={!!errors.bs}
                    helperText={errors.bs?.message}
                  />
                )}
              />
            </Grid>

            <Grid
              item
              xs={12}
              sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}
            >
              <Button
                onClick={handleClose}
                variant="outlined"
                sx={{ minWidth: 100, backgroundColor: "gray", color: "white" }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#835b79",
                  "&:hover": { backgroundColor: "#6a4a63" },
                  minWidth: 100,
                }}
              >
                {employee ? "Update" : "Save"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Modal>
  );
}
