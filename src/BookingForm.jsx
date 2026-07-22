import { useState } from "react";
import {
    Container,
    Paper,
    Typography,
    TextField,
    Grid,
    Card,
    CardContent,
    Button,
    Divider,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    FormControlLabel,
    Checkbox
} from "@mui/material";

import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import PersonIcon from "@mui/icons-material/Person";
import RestaurantIcon from "@mui/icons-material/Restaurant";

import "./BookingForm.css";

function BookingForm() {

    const emptyPassenger = {
        name: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        passportNumber: "",

        mealType: "",
        drinkType: "",
        extraBaggage: "",

        travelInsurance: false,
        priorityBoarding: false,
        loungeAccess: false,
        wheelchairAssistance: false,
        medicalAssistance: false
    };

    const [passengerCount, setPassengerCount] =
        useState(1);

    const [passengers, setPassengers] =
        useState([emptyPassenger]);

    const handlePassengerCount = (event) => {

        const count =
            parseInt(event.target.value) || 1;

        setPassengerCount(count);

        const updatedPassengers =
            Array.from(
                { length: count },
                (_, index) =>
                    passengers[index] || {
                        ...emptyPassenger
                    }
            );

        setPassengers(updatedPassengers);
    };

    const handlePassengerChange = (
        index,
        field,
        value
    ) => {

        const updatedPassengers =
            [...passengers];

        updatedPassengers[index] = {
            ...updatedPassengers[index],
            value
        };

        setPassengers(updatedPassengers);
    };

    const handleSubmit = (event) => {

        event.preventDefault();

        console.log(
            "Passenger Data:",
            passengers
        );

        alert(
            "Passenger details captured successfully ✅"
        );
    };

    return (

        <div className="booking-page">

            <Container maxWidth="xl">

                <div className="airline-banner">

                    <Typography
                        variant="h3"
                        fontWeight="bold"
                    >

                        <FlightTakeoffIcon
                            sx={{
                                fontSize: 45,
                                mr: 2,
                                verticalAlign: "middle"
                            }}
                        />

                        Flight Reservation

                    </Typography>

                    <Typography sx={{ mt: 1 }}>

                        Enter passenger details and customize services

                    </Typography>

                </div>

                <Paper
                    elevation={6}
                    sx={{
                        p: 4,
                        borderRadius: 4
                    }}
                >

                    <div className="booking-hero">

                        <h1>
                            Passenger Information
                        </h1>

                        <p>
                            Add travellers and travel preferences
                        </p>

                    </div>

                    <TextField
                        fullWidth
                        type="number"
                        label="Number Of Passengers"
                        value={passengerCount}
                        onChange={handlePassengerCount}
                        sx={{ mb: 4 }}
                        inputProps={{
                            min: 1,
                            max: 10
                        }}
                    />

                    {passengers.map((passenger, index) => (

                        <Card
                            key={index}
                            className="passenger-card"
                            elevation={4}
                            sx={{ mb: 4 }}
                        >

                            <CardContent>

                                <Typography
                                    variant="h5"
                                    fontWeight="bold"
                                    gutterBottom
                                >

                                    <PersonIcon
                                        sx={{
                                            mr: 1,
                                            verticalAlign: "middle"
                                        }}
                                    />

                                    Passenger {index + 1}

                                </Typography>

                                <Divider
                                    sx={{ mb: 3 }}
                                />

                                <Typography
                                    className="section-title"
                                >

                                    Personal Information

                                </Typography>

                                <Grid
                                    container
                                    spacing={2}
                                >

                                    <Grid item xs={12} md={4}>

                                        <TextField
                                            fullWidth
                                            label="Full Name"
                                            value={passenger.name}
                                            onChange={(e) =>
                                                handlePassengerChange(
                                                    index,
                                                    "name",
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </Grid>

                                    <Grid item xs={12} md={4}>

                                        <TextField
                                            fullWidth
                                            label="Email"
                                            value={passenger.email}
                                            onChange={(e) =>
                                                handlePassengerChange(
                                                    index,
                                                    "email",
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </Grid>

                                    <Grid item xs={12} md={4}>

                                        <TextField
                                            fullWidth
                                            label="Phone Number"
                                            value={passenger.phone}
                                            onChange={(e) =>
                                                handlePassengerChange(
                                                    index,
                                                    "phone",
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </Grid>

                                    <Grid item xs={12} md={3}>

                                        <TextField
                                            fullWidth
                                            label="Age"
                                            value={passenger.age}
                                            onChange={(e) =>
                                                handlePassengerChange(
                                                    index,
                                                    "age",
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </Grid>

                                    <Grid item xs={12} md={3}>

                                        <FormControl fullWidth>

                                            <InputLabel>
                                                Gender
                                            </InputLabel>

                                            <Select
                                                value={passenger.gender}
                                                label="Gender"
                                                onChange={(e) =>
                                                    handlePassengerChange(
                                                        index,
                                                        "gender",
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <MenuItem value="Male">
                                                    Male
                                                </MenuItem>

                                                <MenuItem value="Female">
                                                    Female
                                                </MenuItem>

                                                <MenuItem value="Other">
                                                    Other
                                                </MenuItem>

                                            </Select>

                                        </FormControl>

                                    </Grid>

                                    <Grid item xs={12} md={6}>

                                        <TextField
                                            fullWidth
                                            label="Passport Number"
                                            value={passenger.passportNumber}
                                            onChange={(e) =>
                                                handlePassengerChange(
                                                    index,
                                                    "passportNumber",
                                                    e.target.value
                                                )
                                            }
                                        />

                                    </Grid>

                                </Grid>

                                <Typography
                                    className="section-title"
                                    sx={{ mt: 4 }}
                                >

                                    <RestaurantIcon
                                        sx={{
                                            mr: 1,
                                            verticalAlign: "middle"
                                        }}
                                    />

                                    Additional Services

                                </Typography>

                                <Grid
                                    container
                                    spacing={2}
                                >

                                    <Grid item xs={12} md={4}>

                                        <FormControl fullWidth>

                                            <InputLabel>
                                                Meal Type
                                            </InputLabel>

                                            <Select
                                                value={passenger.mealType}
                                                label="Meal Type"
                                                onChange={(e) =>
                                                    handlePassengerChange(
                                                        index,
                                                        "mealType",
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <MenuItem value="Vegetarian">
                                                    Vegetarian
                                                </MenuItem>

                                                <MenuItem value="Non Vegetarian">
                                                    Non Vegetarian
                                                </MenuItem>

                                                <MenuItem value="Jain">
                                                    Jain Meal
                                                </MenuItem>

                                                <MenuItem value="Vegan">
                                                    Vegan
                                                </MenuItem>

                                            </Select>

                                        </FormControl>

                                    </Grid>

                                    <Grid item xs={12} md={4}>

                                        <FormControl fullWidth>

                                            <InputLabel>
                                                Drinks
                                            </InputLabel>

                                            <Select
                                                value={passenger.drinkType}
                                                label="Drinks"
                                                onChange={(e) =>
                                                    handlePassengerChange(
                                                        index,
                                                        "drinkType",
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <MenuItem value="Water">
                                                    Water
                                                </MenuItem>

                                                <MenuItem value="Tea">
                                                    Tea
                                                </MenuItem>

                                                <MenuItem value="Coffee">
                                                    Coffee
                                                </MenuItem>

                                                <MenuItem value="Juice">
                                                    Juice
                                                </MenuItem>

                                                <MenuItem value="Soft Drink">
                                                    Soft Drink
                                                </MenuItem>

                                            </Select>

                                        </FormControl>

                                    </Grid>

                                    <Grid item xs={12} md={4}>

                                        <FormControl fullWidth>

                                            <InputLabel>
                                                Extra Baggage
                                            </InputLabel>

                                            <Select
                                                value={passenger.extraBaggage}
                                                label="Extra Baggage"
                                                onChange={(e) =>
                                                    handlePassengerChange(
                                                        index,
                                                        "extraBaggage",
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <MenuItem value="0">
                                                    No Extra Baggage
                                                </MenuItem>

                                                <MenuItem value="5">
                                                    +5 KG
                                                </MenuItem>

                                                <MenuItem value="10">
                                                    +10 KG
                                                </MenuItem>

                                                <MenuItem value="15">
                                                    +15 KG
                                                </MenuItem>

                                                <MenuItem value="20">
                                                    +20 KG
                                                </MenuItem>

                                            </Select>

                                        </FormControl>

                                    </Grid>

                                </Grid>

                                <Grid
                                    container
                                    spacing={2}
                                    sx={{ mt: 2 }}
                                >

                                    <Grid item xs={12}>

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={passenger.travelInsurance}
                                                    onChange={(e) =>
                                                        handlePassengerChange(
                                                            index,
                                                            "travelInsurance",
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                            }
                                            label="Travel Insurance"
                                        />

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={passenger.priorityBoarding}
                                                    onChange={(e) =>
                                                        handlePassengerChange(
                                                            index,
                                                            "priorityBoarding",
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                            }
                                            label="Priority Boarding"
                                        />

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={passenger.loungeAccess}
                                                    onChange={(e) =>
                                                        handlePassengerChange(
                                                            index,
                                                            "loungeAccess",
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                            }
                                            label="Lounge Access"
                                        />

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={passenger.wheelchairAssistance}
                                                    onChange={(e) =>
                                                        handlePassengerChange(
                                                            index,
                                                            "wheelchairAssistance",
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                            }
                                            label="Wheelchair Assistance"
                                        />

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={passenger.medicalAssistance}
                                                    onChange={(e) =>
                                                        handlePassengerChange(
                                                            index,
                                                            "medicalAssistance",
                                                            e.target.checked
                                                        )
                                                    }
                                                />
                                            }
                                            label="Medical Assistance"
                                        />

                                    </Grid>

                                </Grid>

                            </CardContent>

                        </Card>

                    ))}

                    <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        className="submit-btn"
                        onClick={handleSubmit}
                    >

                        Continue Booking

                    </Button>

                </Paper>

            </Container>

        </div>
    );
}

export default BookingForm;

