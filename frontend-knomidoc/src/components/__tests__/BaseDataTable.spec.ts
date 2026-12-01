import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseDataTable from '../BaseDataTable.vue'

const columns = [
  { key: 'id', label: 'N° PREV', sortable: true },
  { key: 'descripcion', label: 'Detalle' },
]
const rows = [
  { id: 10, descripcion: 'b' },
  { id: 2, descripcion: 'a' },
]

describe('BaseDataTable · orden en el servidor', () => {
  it('no reordena las filas localmente: respeta el orden que entrega el servidor', () => {
    const w = mount(BaseDataTable, { props: { columns, rows, serverSort: true, sortBy: 'id' } })
    const celdas = w.findAll('tbody tr').map((tr) => tr.find('td').text())
    expect(celdas).toEqual(['10', '2'])
  })

  it('el primer clic pide ascendente y, sobre la misma columna, alterna a descendente', async () => {
    const w = mount(BaseDataTable, { props: { columns, rows, serverSort: true } })
    await w.find('thead button').trigger('click')
    expect(w.emitted('update:sort')?.[0]).toEqual(['id', 'asc'])

    await w.setProps({ sortBy: 'id', sortDir: 'asc' })
    await w.find('thead button').trigger('click')
    expect(w.emitted('update:sort')?.[1]).toEqual(['id', 'desc'])
  })

  it('marca la columna ordenada con aria-sort', async () => {
    const w = mount(BaseDataTable, {
      props: { columns, rows, serverSort: true, sortBy: 'id', sortDir: 'desc' },
    })
    expect(w.find('th').attributes('aria-sort')).toBe('descending')
  })

  it('las columnas sin sortable no tienen botón', () => {
    const w = mount(BaseDataTable, { props: { columns, rows, serverSort: true } })
    expect(w.findAll('thead th')[1].find('button').exists()).toBe(false)
  })
})
