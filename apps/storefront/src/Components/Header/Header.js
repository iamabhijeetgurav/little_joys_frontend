import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import MenuItem from '@mui/material/MenuItem';
import CakeOutlined from '@mui/icons-material/CakeOutlined';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { capitalizeFirstLetter } from '../../Utils/RefineArray';
import { logoutUser } from '../../Redux/Features/UserSlice';
import header_logo from '../../Assets/Images/Logos/header_logo.png'


const Header = () => {
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const user = useSelector((state) => state.user.user)
    const isAuthenticated = useSelector((state) => state.user.isAuthenticated)
    const userName = user?.name ? capitalizeFirstLetter(user.name) : null

    return (
        <AppBar position="static" sx={{ backgroundColor: '#42032C' }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                            '&:hover': {
                                color: '#f5d56a',
                            },
                        }}
                    >
                        <img src={header_logo} alt='header-logo' height={75} width={75} />
                    </Typography>

                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                            '&:hover': {
                                color: '#f5d56a',
                            },
                        }}
                    >

                        LittleJoys
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="open navigation menu"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{
                                display: { xs: 'block', md: 'none' },
                            }}
                        >
                            <MenuItem onClick={() => {
                                handleCloseNavMenu()
                                navigate('/menu')
                            }} sx={{ '&:hover': { color: '#f5d56a' } }}>
                                <Typography textAlign="center"> <CakeOutlined /> Menu</Typography>
                            </MenuItem>
                            <MenuItem onClick={() => {
                                handleCloseNavMenu()
                                navigate('/cart')
                            }} sx={{ '&:hover': { color: '#f5d56a' } }}>
                                <Typography textAlign="center"> <ShoppingCartOutlined /> Cart</Typography>
                            </MenuItem>
                        </Menu>
                    </Box>

                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <MenuItem onClick={() => {
                            handleCloseNavMenu()
                            navigate('/menu')
                        }} sx={{ '&:hover': { color: '#f5d56a' } }}>
                            <Typography textAlign="center"> <CakeOutlined /> Menu</Typography>
                        </MenuItem>
                        <MenuItem onClick={() => {
                            handleCloseNavMenu()
                            navigate('/cart')
                        }} sx={{ '&:hover': { color: '#f5d56a' } }}>
                            <Typography textAlign="center"> <ShoppingCartOutlined /> Cart</Typography>
                        </MenuItem>
                    </Box>

                    <Box sx={{ flexGrow: 0 }}>
                        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, color: 'inherit', '&:hover': { color: '#f5d56a' } }} aria-label="open account menu">
                            <Typography textAlign="center" sx={{ color: 'inherit' }}>
                                {isAuthenticated && userName ?
                                    <span>
                                        {userName}
                                    </span> :
                                    <span>
                                        Hi Guest
                                    </span>}
                            </Typography>
                        </IconButton>
                        <Menu
                            sx={{ mt: '45px' }}
                            id="menu-user"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            <MenuItem onClick={() => {
                                if (isAuthenticated) {
                                    navigate('/profile')
                                } else {
                                    navigate('/signin')
                                }
                                handleCloseUserMenu()
                            }}>
                                <Typography textAlign="center">My Account</Typography>
                            </MenuItem>
                            <MenuItem onClick={() => {
                                if (isAuthenticated) {
                                    navigate('/my-orders')
                                } else {
                                    navigate('/signin')
                                }
                                handleCloseUserMenu()
                            }}>
                                <Typography textAlign="center">My orders</Typography>
                            </MenuItem>
                            <MenuItem onClick={handleCloseUserMenu}>
                                <Typography textAlign="center">
                                    {isAuthenticated ?
                                        <span onClick={() => {
                                            dispatch(logoutUser())
                                            navigate('/home')
                                        }}>
                                            Logout
                                        </span>
                                        :
                                        <span onClick={() => {
                                            navigate('/signin')
                                        }}>
                                            Login/Register
                                        </span>}
                                </Typography>
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
export default Header
