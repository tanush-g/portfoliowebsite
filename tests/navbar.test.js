import { ChakraProvider } from '@chakra-ui/react'
import { render } from '@testing-library/react'
import Navbar from '../components/navbar'

describe('Navbar', () => {
    it('marks the current route in the primary navigation', () => {
        const { container } = render(
            <ChakraProvider>
                <Navbar path="/works" />
            </ChakraProvider>
        )

        expect(container.querySelector('a[href="/works"]')).toHaveAttribute(
            'aria-current',
            'page'
        )
    })

    it('does not mark a different route as current', () => {
        const { container } = render(
            <ChakraProvider>
                <Navbar path="/" />
            </ChakraProvider>
        )

        expect(container.querySelector('a[href="/works"]')).not.toHaveAttribute(
            'aria-current'
        )
    })
})
