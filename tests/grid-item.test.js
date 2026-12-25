import { render, screen } from '@testing-library/react'
import { WorkGridItem } from '../components/grid-item'

describe('WorkGridItem', () => {
    it('links to the work detail page and displays its title', () => {
        render(
            <WorkGridItem
                id="neuroface"
                title="NeuroFace"
                thumbnail="/images/works/neuroface.png"
            />
        )

        expect(screen.getByRole('link', { name: 'NeuroFace' })).toHaveAttribute(
            'href',
            '/works/neuroface'
        )
    })

    it('uses the work title as the thumbnail alternative text', () => {
        render(
            <WorkGridItem
                id="neuroface"
                title="NeuroFace"
                thumbnail="/images/works/neuroface.png"
            />
        )

        expect(
            screen.getByRole('img', { name: 'NeuroFace' })
        ).toBeInTheDocument()
    })
})
