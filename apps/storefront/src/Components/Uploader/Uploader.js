import Button from '@mui/material/Button'
import Input from '@mui/material/Input'
import { useState } from 'react'

const validFileTypes = ['image/png', 'image/jpg', 'image/jpeg']

const Uploader = () => {

    const [error, setError] = useState('')

    const handleUploadInput = (e) => {
        const file = e.target.files[0]
        if (!file) return

        if (!validFileTypes.includes(file.type)) {
            setError('Invalid file type..! Must be png, jpeg, jpg')
            return
        }
        setError('')
    }

    return (
        <div className="uploader-main">
            <Input type='file' id='inputImage' onChange={handleUploadInput} hidden />
            <Button as='label' htmlFor="inputImage">
                Upload
            </Button>
            {error &&
                <div className='error-upload' style={{ color: "red" }}>
                    {error}
                </div>
            }
        </div>
    )
}

export default Uploader
