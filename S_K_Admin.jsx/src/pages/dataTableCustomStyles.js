export const dataTableCustomStyles = {
  table: {
    style: {
      backgroundColor: 'var(--bs-card-bg, var(--bs-body-bg))',
      color: 'var(--bs-body-color)',
    },
  },
  headRow: {
    style: {
      backgroundColor: 'var(--bs-card-bg, var(--bs-body-bg))',
      borderBottomColor: 'var(--bs-border-color)',
      color: 'var(--bs-heading-color, var(--bs-body-color))',
      minHeight: '52px',
    },
  },
  headCells: {
    style: {
      color: 'var(--bs-heading-color, var(--bs-body-color))',
    },
  },
  rows: {
    style: {
      backgroundColor: 'var(--bs-card-bg, var(--bs-body-bg))',
      color: 'var(--bs-body-color)',
      borderBottomColor: 'var(--bs-border-color)',
    },
    highlightOnHoverStyle: {
      backgroundColor: 'var(--bs-tertiary-bg, rgba(0,0,0,0.03))',
      color: 'var(--bs-body-color)',
      transitionDuration: '0.15s',
    },
  },
  pagination: {
    style: {
      backgroundColor: 'var(--bs-card-bg, var(--bs-body-bg))',
      color: 'var(--bs-body-color)',
      borderTopColor: 'var(--bs-border-color)',
    },
  },
  noData: {
    style: {
      backgroundColor: 'var(--bs-card-bg, var(--bs-body-bg))',
      color: 'var(--bs-body-color)',
    },
  },
};