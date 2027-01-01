import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import AllCakes from './AllCakes'
import CakeService from '../../Service/CakeService/CakeService'

vi.mock('react-redux', () => ({
    useDispatch: () => vi.fn()
}))

vi.mock('../../Service/CakeService/CakeService', () => ({
    __esModule: true,
    default: {
        fetchAllCakes: vi.fn()
    }
}))

test('shows a retry message when the menu request fails', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    CakeService.fetchAllCakes.mockResolvedValue(undefined)

    render(<AllCakes />)

    expect(await screen.findByRole('alert')).toHaveTextContent(
        'The cake menu is temporarily unavailable. Please try again.'
    )
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()

    consoleError.mockRestore()
})
