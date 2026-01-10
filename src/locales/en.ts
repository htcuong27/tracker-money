const en = {
    nav: {
        home: 'Home',
        calendar: 'Calendar',
        moments: 'Moments',
        stats: 'Stats'
    },
    header: {
        welcome: 'Welcome back'
    },
    auth: {
        login: 'Login to Continue',
        email: 'Email address',
        enter: 'Enter App'
    },
    common: {
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add',
        date: 'Date',
        note: 'Note',
        amount: 'Amount',
        loading: 'Loading...'
    },
    transaction: {
        addTrans: 'Add Transaction',
        editTrans: 'Edit Transaction',
        income: 'Income',
        expense: 'Expense',
        category: 'Category',
        customCat: 'New Category',
        addCat: 'Add'
    },
    dashboard: {
        balance: 'Total Balance',
        recent: 'Recent Transactions'
    },
    calendar: {
        title: 'Contribution Calendar',
        history: 'Daily History',
        less: 'Less',
        more: 'More',
        income: 'Income',
        expense: 'Expense'
    },
    moments: {
        title: 'Moments',
        capture: 'New Moment',
        takePhoto: 'Camera',
        upload: 'Gallery',
        albumTitle: 'Albums',
        capturedAt: 'Captured at',
        confirmDelete: 'Delete this photo?',
        captureSuccess: 'Photo captured successfully!',
        notificationTitle: 'Moment Saved',
        notificationBody: 'Your memory has been successfully captured and saved.'
    },
    stats: {
        title: 'Statistics',
        distribution: 'Spending Distribution',
        trend: 'Trend',
        insights: 'Insights',
        noData: 'No data for stats',
        overspending: 'You are spending too much on {category} ({percent}%). Consider cutting back!',
        exceedIncome: 'Monthly spending exceeds income!'
    }
};

export default en;
export type Translations = typeof en;
