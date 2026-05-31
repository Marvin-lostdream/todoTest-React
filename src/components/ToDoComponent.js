import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { red } from "@mui/material/colors";
import TextField from "@mui/material/TextField";
import { useEffect, useState } from "react";
import Grid from "@mui/material/Grid";

// Others
import { v4 as uuidv4 } from "uuid";
import { useContext } from "react";
import { TodosCon } from "../context";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import TaskComponent from "./TaskComponente";

export default function ToDoComponent() {
  const { todos, setTodos } = useContext(TodosCon);
  const [inputAdd, setInputAdd] = useState("");
  const [toDoTo, setToDoTo] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editeDialogOpen, setEditDialogOpen] = useState(false);
  const [editeInfo, setEditeInfo] = useState({ title: "", body: "" });
  const [filter, setFilter] = useState("all");

  function handleEditClick(todo) {
    setEditDialogOpen(true);
    setToDoTo(todo);
    setEditeInfo({ title: todo.title, body: todo.body || "" });
  }

  function handleDeleteClick(todo) {
    setDeleteDialogOpen(true);
    setToDoTo(todo);
  }

  function handleCloseDialog() {
    setDeleteDialogOpen(false);
    setToDoTo(null);
  }

  function confirmDelete() {
    if (toDoTo) {
      const updatedTodos = todos.filter((todo) => todo.id !== toDoTo.id);
      setTodos(updatedTodos);
      setDeleteDialogOpen(false);
      setToDoTo(null);
    }
  }

  function confirmEdit() {
    if (toDoTo) {
      const updatedTodos = todos.map((todo) => {
        if (todo.id === toDoTo.id) {
          return {
            ...todo,
            title: editeInfo.title,
            body: editeInfo.body,
          };
        }
        return todo;
      });
      setTodos(updatedTodos);
      setEditDialogOpen(false);
      setToDoTo(null);
      setEditeInfo({ title: "", body: "" });
    }
  }

  const filteredTodos = () => {
    if (filter === "completed") {
      return todos.filter((todo) => todo.isCompleted === true);
    }
    if (filter === "uncompleted") {
      return todos.filter((todo) => todo.isCompleted === false);
    }
    return todos; // all
  };

  const getFilteredTodo = filteredTodos();

  const todosJsx = getFilteredTodo.map((todo) => {
    return (
      <TaskComponent
        key={todo.id}
        todo={todo}
        onDelete={handleDeleteClick}
        onEdit={handleEditClick}
      />
    );
  });

  const theme = createTheme({
    palette: {
      primary: {
        main: red[600],
      },
    },
    typography: {
      fontFamily: "Alexandria ,  sans-serif",
    },
  });

  // Event Handler

  function handelClickAdd() {
    if (inputAdd.trim() === "") return;
    const newTask = {
      id: uuidv4(),
      title: inputAdd,
      isCompleted: false,
    };

    setTodos([...todos, newTask]);
    setInputAdd("");
  }

  useEffect(() => {
    localStorage.setItem("Tasks", JSON.stringify(todos));
  }, [todos]);

  return (
    <>
      <Container maxWidth="sm" style={{ textAlign: "center" }}>
        <ThemeProvider theme={theme}>
          <Card sx={{ minWidth: 275, p: 1 }}>
            <CardContent>
              <Typography
                gutterBottom
                variant="h1"
                sx={{ color: "text.primary" }}
              >
                مهامي
              </Typography>
              <Divider />
              <ToggleButtonGroup
                exclusive
                value={filter}
                onChange={(e, newValue) => {
                  if (newValue !== null) {
                    setFilter(newValue);
                  }
                }}
                variant="contained"
                style={{ marginTop: "30px", direction: "ltr" }}
              >
                <ToggleButton value="uncompleted">غير منجز</ToggleButton>
                <ToggleButton value="completed">المنجز</ToggleButton>
                <ToggleButton value="all">الكل</ToggleButton>
              </ToggleButtonGroup>
            </CardContent>
            <Divider />
            <Typography
              variant="body2"
              sx={{ mt: 2, textAlign: "center", color: "text.secondary" }}
            >
              عدد المهام : {getFilteredTodo.length} من {todos.length}
            </Typography>
            <Typography sx={{ maxHeight: "35vh", overflowY: "scroll" }}>
              {todosJsx}
            </Typography>
            <Divider />
            <Grid container spacing={2} style={{ marginTop: "20px" }}>
              <Grid size={8}>
                <TextField
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  color=""
                  style={{ width: "100%" }}
                  onChange={(e) => {
                    setInputAdd(e.target.value);
                  }}
                  value={inputAdd}
                />
              </Grid>
              <Grid size={4}>
                <Button
                  onClick={handelClickAdd}
                  variant="contained"
                  color="primary"
                  style={{
                    width: "100%",
                    height: "100%",
                    fontWeight: "bold",
                  }}
                  disabled={inputAdd.trim().length === 0}
                >
                  إضافة مهمة
                </Button>
              </Grid>
            </Grid>
          </Card>

          {/* Start Edit Dialog */}
          <Dialog
            open={editeDialogOpen}
            style={{ direction: "rtl" }}
            onClose={() => {
              setEditDialogOpen(false);
              setToDoTo(null);
            }}
          >
            <DialogTitle>تعديل المهمة</DialogTitle>
            <DialogContent>
              <form>
                <TextField
                  autoFocus
                  required
                  margin="dense"
                  id="name"
                  name="taskName"
                  label="عنوان المهمة"
                  type="text"
                  fullWidth
                  variant="standard"
                  value={editeInfo.title}
                  onChange={(e) =>
                    setEditeInfo({ ...editeInfo, title: e.target.value })
                  }
                />
                <TextField
                  required
                  margin="dense"
                  id="name"
                  name="details"
                  label="تفاصيل المهمة"
                  type="text"
                  fullWidth
                  variant="standard"
                  value={editeInfo.body}
                  onChange={(e) =>
                    setEditeInfo({ ...editeInfo, body: e.target.value })
                  }
                />
              </form>
            </DialogContent>
            <DialogActions>
              <Button
                onClick={() => {
                  setEditDialogOpen(false);
                  setToDoTo(null);
                }}
              >
                إغلاق
              </Button>
              <Button type="submit" onClick={confirmEdit}>
                تعديل المهمة
              </Button>
            </DialogActions>
          </Dialog>

          {/* End Edit Dialog */}

          {/* Start Delete Dialog */}
          <Dialog
            style={{ direction: "rtl" }}
            open={deleteDialogOpen}
            onClose={handleCloseDialog}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            role="alertdialog"
          >
            <DialogTitle id="alert-dialog-title">
              هل انت متأكد من رغبتك في حذف المهمة ؟
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                لا يمكن التراجع عن الحذف بعد إتمامه
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>إغلاق</Button>
              <Button onClick={confirmDelete}>تأكيد</Button>
            </DialogActions>
          </Dialog>
          {/* End Delete Dialog */}
        </ThemeProvider>
      </Container>
    </>
  );
}
