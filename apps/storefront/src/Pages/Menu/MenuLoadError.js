import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'

const MenuLoadError = ({ message = "The cake menu is temporarily unavailable. Please try again." }) => (
    <Alert
        severity="error"
        action={
            <Button color="inherit" size="small" onClick={() => window.location.reload()}>
                Retry
            </Button>
        }
    >
        {message}
    </Alert>
)

export default MenuLoadError
