import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CheckIcon from "@mui/icons-material/Check";
import Grid from "@mui/material/Grid";

import { useContext } from "react";
import { TodosCon } from "../context";

export default function TaskComponent({ todo, onDelete, onEdit }) {
  const { todos, setTodos } = useContext(TodosCon);

  function handelCheckClick(id) {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodos(updatedTodos);
  }

  const btnShape = {
    bgcolor: "white",
    borderRadius: "50%",
    p: 1,
  };

  return (
    <>
      <Card
        sx={{
          minWidth: 275,
          m: 2,
          bgcolor: "#283593",
          transition: "all 0.2s",
          boxShadow: "0 4px 12px -4px rgba(0 , 0 , 0 , 0.5)",
          ":hover": {
            transform: "translateY(-3px)",
            boxShadow: "0 7px 7px rgba(0 , 0 , 0 ,0.4)",
            pt: 1,
            pb: 1,
          },
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: "right",
                  fontWeight: "bold",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  textAlign: "right",
                  fontWeight: "bold",
                  fontSize: "15px",
                }}
              >
                {todo.body}
              </Typography>
            </Grid>
            <Grid
              size={6}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* Delete Icon Button */}
              <IconButton aria-label="delete" onClick={() => onDelete(todo)}>
                <DeleteOutlineOutlinedIcon
                  className="iconBtn"
                  sx={btnShape}
                  style={{ color: "#b23c17", border: "solid #b23c17 3px" }}
                />
              </IconButton>

              {/*// Delete Icon Button //*/}

              <IconButton aria-label="edit" onClick={() => onEdit(todo)}>
                <EditOutlinedIcon
                  className="iconBtn"
                  sx={btnShape}
                  style={{ color: "#1769aa", border: "solid #1769aa 3px" }}
                />
              </IconButton>

              {/* Check Icon Btn */}

              <IconButton
                aria-label="check"
                onClick={() => {
                  handelCheckClick(todo.id);
                }}
              >
                <CheckIcon
                  className="iconBtn"
                  sx={btnShape}
                  style={{
                    color: todo.isCompleted ? "#fff" : "#8bc34a",
                    border: "solid #8bc34a 3px",
                    backgroundColor: todo.isCompleted ? "#8bc34a" : "#fff",
                  }}
                />
              </IconButton>
              {/*=== Check Icon Btn ===*/}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
