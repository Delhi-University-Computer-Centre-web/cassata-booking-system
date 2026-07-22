import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import {
    Container,
    Typography,
    Card,
    CardContent,
    Grid,
    Chip,
    Button,
    TextField,
    Alert,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";

import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SearchIcon from "@mui/icons-material/Search";

import CancelBooking from "./CancelBooking";
import "./BookingList.css";

function BookingList() {

    const [bookings, setBookings] =
        useState([]);

    const [errorMessage, setErrorMessage] =
        useState("");

    const [searchTerm, setSearchTerm] =
        useState("");

    function getAllBookings() {

        axios
            .get(
                "http://localhost:8098/api/bookings"
            )
            .then((response) => {

                setBookings(response.data);

                setErrorMessage("");

            })
            .catch((error) => {

                console.log(error);

                setErrorMessage(
                    "Error Fetching Bookings"
                );

            });
    }

    useEffect(() => {

        getAllBookings();

    }, []);

    const filteredBookings =
        bookings.filter((booking) =>
            booking.bookingReference
                ?.toLowerCase()
                .includes(
                    searchTerm.toLowerCase()
                )
        );

    return (

        <div className="booking-container">

            <Container maxWidth="xl">

                {/* Hero Banner */}

                <div className="hero-section">

                    <FlightTakeoffIcon
                        sx={{
                            fontSize: 70,
                            mb: 2
                        }}
                    />

                    <Typography
                        variant="h3"
                        fontWeight="bold"
                    >

                        Booking Center

                    </Typography>

                    <Typography
                        variant="h6"
                    >

                        Manage and monitor all flight reservations

                    </Typography>

                </div>

                {/* Stats Section */}

                <Grid
                    container
                    spacing={3}
                    sx={{ mb: 4 }}
                >

                    <Grid
                        item
                        xs={12}
                        md={4}
                    >

                        <Card
                            className="stats-card"
                        >

                            <CardContent
                                sx={{
                                    textAlign: "center"
                                }}
                            >

                                <ConfirmationNumberIcon
                                    className="stats-icon"
                                />

                                <Typography
                                    variant="h4"
                                    fontWeight="bold"
                                >

                                    {bookings.length}

                                </Typography>

                                <Typography>

                                    Total Bookings

                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                </Grid>

                {/* Error */}

                {errorMessage && (

                    <Alert
                        severity="error"
                        sx={{
                            mb: 3
                        }}
                    >

                        {errorMessage}

                    </Alert>

                )}

                {/* Search */}

                <TextField
                    fullWidth
                    placeholder="Search Booking Reference..."
                    value={searchTerm}
                    onChange={(e) =>
                        setSearchTerm(
                            e.target.value
                        )
                    }
                    className="search-box"
                    InputProps={{
                        startAdornment:
                            <SearchIcon
                                sx={{
                                    mr: 1
                                }}
                            />
                    }}
                />

                {/* Table */}

                <Paper
                    elevation={5}
                    className="table-container"
                >

                    <TableContainer>

                        <Table>

                            <TableHead>

                                <TableRow>

                                    <TableCell>
                                        Booking ID
                                    </TableCell>

                                    <TableCell>
                                        Reference
                                    </TableCell>

                                    <TableCell>
                                        Flight
                                    </TableCell>

                                    <TableCell>
                                        Seat
                                    </TableCell>

                                    <TableCell>
                                        Status
                                    </TableCell>

                                    <TableCell>
                                        Actions
                                    </TableCell>

                                </TableRow>

                            </TableHead>

                            <TableBody>

                                {

                                    filteredBookings
                                        .length === 0 ? (

                                        <TableRow>

                                            <TableCell
                                                colSpan={6}
                                                align="center"
                                            >

                                                No Bookings Found

                                            </TableCell>

                                        </TableRow>

                                    ) : (

                                        filteredBookings.map(
                                            (
                                                booking
                                            ) => (

                                                <TableRow
                                                    key={
                                                        booking.bookingId
                                                    }
                                                >

                                                    <TableCell>

                                                        {
                                                            booking.bookingId
                                                        }

                                                    </TableCell>

                                                    <TableCell>

                                                        <Chip
                                                            label={
                                                                booking.bookingReference
                                                            }
                                                            color="primary"
                                                            variant="outlined"
                                                        />

                                                    </TableCell>

                                                    <TableCell>

                                                        {
                                                            booking.flightNumber
                                                        }

                                                    </TableCell>

                                                    <TableCell>

                                                        {
                                                            booking.seatNumber
                                                        }

                                                    </TableCell>

                                                    <TableCell>

                                                        <Chip
                                                            label={
                                                                booking.bookingStatus
                                                            }
                                                            color={
                                                                booking.bookingStatus ===
                                                                "CONFIRMED"
                                                                    ? "success"
                                                                    : booking.bookingStatus ===
                                                                      "PENDING"
                                                                    ? "warning"
                                                                    : "error"
                                                            }
                                                        />

                                                    </TableCell>

                                                    <TableCell>

                                                        <div className="action-buttons">

                                                            <Button
                                                                variant="contained"
                                                                size="small"
                                                                component={Link}
                                                                to={`/bookings/${booking.bookingId}`}
                                                                startIcon={
                                                                    <VisibilityIcon />
                                                                }
                                                            >

                                                                View

                                                            </Button>

                                                            <CancelBooking
                                                                bookingId={
                                                                    booking.bookingId
                                                                }
                                                                getAllBookings={
                                                                    getAllBookings
                                                                }
                                                            />

                                                        </div>

                                                    </TableCell>

                                                </TableRow>

                                            )
                                        )

                                    )

                                }

                            </TableBody>

                        </Table>

                    </TableContainer>

                </Paper>

            </Container>

        </div>

    );
}

export default BookingList;