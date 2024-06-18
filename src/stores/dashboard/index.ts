import {memoize} from "lodash";
import {TEvent} from "../../types/data.ts";
import {observable} from "mobx";


class DashboardStore {
    data = observable.box<TEvent[]>([
        {
            id: '1',
            admin_id: 1,
            patient: {
                id: 1,
                admin_id: 1,
                name: 'John Doe',
                date_of_birth: '1990-01-01',
                location: 'Location 1',
                created_at: '2021-01-01',
                updated_at: '2021-01-01',
            },
            agents: [
                { id: 1, admin_id: 1, name: 'Alice Smith', gender: 'f', phone: '123456789', station: 'Station 1', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 2, admin_id: 1, name: 'Bob Johnson', gender: 'm', phone: '123456789', station: 'Station 2', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
            ],
            category: 'Category 1',
            event_status: 'Happening Now',
            time: new Date(),
            is_deleted: false,
            created_at: '2021-01-01',
            updated_at: '2021-01-01',
        },
        {
            id: '2',
            admin_id: 1,
            patient: {
                id: 2,
                admin_id: 1,
                name: 'Jane Smith',
                date_of_birth: '1985-01-01',
                location: 'Location 2',
                created_at: '2021-01-01',
                updated_at: '2021-01-01',
            },
            agents: [
                { id: 1, admin_id: 1, name: 'Alice Smith', gender: 'f', phone: '123456789', station: 'Station 1', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 3, admin_id: 1, name: 'Charlie Brown', gender: 'm', phone: '123456789', station: 'Station 3', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 4, admin_id: 1, name: 'David Wilson', gender: 'm', phone: '123456789', station: 'Station 4', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
            ],
            category: 'Category 2',
            event_status: 'Completed',
            time: new Date(Date.now() - 86400000),
            is_deleted: false,
            created_at: '2021-01-01',
            updated_at: '2021-01-01',
        },
        {
            id: '1',
            admin_id: 1,
            patient: {
                id: 1,
                admin_id: 1,
                name: 'John Doe',
                date_of_birth: '1990-01-01',
                location: 'Location 1',
                created_at: '2021-01-01',
                updated_at: '2021-01-01',
            },
            agents: [
                { id: 1, admin_id: 1, name: 'Alice Smith', gender: 'f', phone: '123456789', station: 'Station 1', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 2, admin_id: 1, name: 'Bob Johnson', gender: 'm', phone: '123456789', station: 'Station 2', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 3, admin_id: 1, name: 'Charlie Brown', gender: 'm', phone: '123456789', station: 'Station 3', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 4, admin_id: 1, name: 'David Wilson', gender: 'm', phone: '123456789', station: 'Station 4', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
            ],
            category: 'Category 1',
            event_status: 'Happening Now',
            time: new Date(),
            is_deleted: false,
            created_at: '2021-01-01',
            updated_at: '2021-01-01',
        },
        {
            id: '2',
            admin_id: 1,
            patient: {
                id: 2,
                admin_id: 1,
                name: 'Jane Smith',
                date_of_birth: '1985-01-01',
                location: 'Location 2',
                created_at: '2021-01-01',
                updated_at: '2021-01-01',
            },
            agents: [
                { id: 1, admin_id: 1, name: 'Alice Smith', gender: 'f', phone: '123456789', station: 'Station 1', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 2, admin_id: 1, name: 'Bob Johnson', gender: 'm', phone: '123456789', station: 'Station 2', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
            ],
            category: 'Category 2',
            event_status: 'Completed',
            time: new Date(Date.now() - 86400000),
            is_deleted: false,
            created_at: '2021-01-01',
            updated_at: '2021-01-01',
        },
        {
            id: '2',
            admin_id: 1,
            patient: {
                id: 2,
                admin_id: 1,
                name: 'Jane Smith',
                date_of_birth: '1985-01-01',
                location: 'Location 2',
                created_at: '2021-01-01',
                updated_at: '2021-01-01',
            },
            agents: [
                { id: 1, admin_id: 1, name: 'Alice Smith', gender: 'f', phone: '123456789', station: 'Station 1', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 2, admin_id: 1, name: 'Bob Johnson', gender: 'm', phone: '123456789', station: 'Station 2', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 3, admin_id: 1, name: 'Charlie Brown', gender: 'm', phone: '123456789', station: 'Station 3', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 4, admin_id: 1, name: 'David Wilson', gender: 'm', phone: '123456789', station: 'Station 4', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
                { id: 4, admin_id: 1, name: 'David Wilson', gender: 'm', phone: '123456789', station: 'Station 4', date_of_birth: '1990-01-01', is_active: true, created_on: '2021-01-01' },
            ],
            category: 'Category 2',
            event_status: 'Completed',
            time: new Date(Date.now() - 86400000),
            is_deleted: false,
            created_at: '2021-01-01',
            updated_at: '2021-01-01',
        },
    ])


     handleCardClick = (event: TEvent) => {
        alert(`Event clicked: ${event.patient.name}`);
    };

}
const getDashboardStore = memoize(() => new DashboardStore(), () => 1)
export default getDashboardStore