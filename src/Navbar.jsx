import { Link } from "react-router-dom";

import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Container
} from "@mui/material";

import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import AddCircleIcon from "@mui/icons-material/AddCircle";

import "./Navbar.css";

function Navbar() {

    return (

        <AppBar
            position="sticky"
            className="navbar-custom"
            elevation={0}
        >

            <Container maxWidth="xl">

                <Toolbar
                    disableGutters
                    className="navbar-toolbar"
                >

                    <Typography
                        component={Link}
                        to="/"
                        className="navbar-brand"
                    >

                        <FlightTakeoffIcon
                            sx={{
                                mr: 1,
                                fontSize: 35
                            }}
                        />

                        SkyJet Airlines

                    </Typography>

                    <Box
                        className="nav-links"
                    >

                        <Button
                            component={Link}
                            to="/"
                            startIcon={
                                <DashboardIcon />
                            }
                            className="nav-btn"
                        >

                            Dashboard

                        </Button>

                        <Button
                            component={Link}
                            to="/"
                            startIcon={
                                <ConfirmationNumberIcon />
                            }
                            className="nav-btn"
                        >

                            Bookings

                        </Button>

                        <Button
                            component={Link}
                            to="/create-booking"
                            startIcon={
                                <AddCircleIcon />
                            }
                            className="booking-btn"
                        >

                            Create Booking

                        </Button>

                    </Box>

                </Toolbar>

            </Container>

        </AppBar>

    );
}

export default Navbar;