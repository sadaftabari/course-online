import React, { useMemo } from 'react'
import {
    MoreVertical,
    Shield,
    BookOpen,
    User,
    Award,
    Users
} from "react-feather";

import {
    Card,
    CardHeader,
    CardBody,
    CardText,
    CardTitle,
    DropdownToggle,
    DropdownMenu,
    DropdownItem,
    UncontrolledDropdown,
    Progress
} from "reactstrap";
import { useUserManagement } from '../../utility/hooks/useUserManagement';

const DashboardUsersData = () => {
    const { data: users, isLoading: usersLoading, isError: usersErroe } = useUserManagement({
        PageNumber: 1,
        RowsOfPage: 10000,
    });
    
    const roleConfig = {
        admin: { label: "ادمین", icon: Shield, color: "primary" },
        teacher: { label: "مدرس", icon: BookOpen, color: "info" },
        student: { label: "دانشجو", icon: User, color: "success" },
        GOD: { label: "مدیر کل", icon: Award, color: "danger" }
    };

    const roleStats = useMemo(() => {
        const allRoles = users?.roles ?? [];
        const list = users?.listUser ?? [];
        const total = list.length || 1; 

        return allRoles.map((role) => {
            const count = list.filter((u) =>
                u.roles?.includes(role.name)
            ).length;

            const percentage = Math.round((count / total) * 100);

            const config = roleConfig[role.name] || {
                label: role.name,
                icon: Users,
                color: "secondary"
            };

            return {
                name: role.name,
                label: config.label,
                icon: config.icon,
                color: config.color,
                count,
                percentage
            };
        });
    }, [users]);

    const renderStates = () => {
        if (!roleStats.length) {
            return (
                <p className="text-muted mb-0">
                    داده‌ای برای نمایش وجود ندارد
                </p>
            );
        }

        return roleStats.map((role) => {
            const Icon = role.icon;

            return (
                <div
                    key={role.name}
                    className="d-flex align-items-center mb-2"
                >
                    <div
                        className={`avatar bg-light-${role.color} rounded me-1`}
                    >
                        <div className="avatar-content">
                            <Icon size={18} />
                        </div>
                    </div>

                    <div className="flex-grow-1">
                        <div className="d-flex justify-content-between mb-25">
                            <span className="fw-bolder">{role.label}</span>
                            <span className="text-muted">
                                {role.count} نفر ({role.percentage}%)
                            </span>
                        </div>
                        <Progress
                            value={role.percentage}
                            color={role.color}
                            style={{ height: "6px" }}
                        />
                    </div>
                </div>
            );
        });
    };
    return (
        <div><Card className="card-browser-states">
            <CardHeader>
                <div>
                    <CardTitle tag="h4">وضعیت نقش‌های کاربران</CardTitle>
                    <CardText className="font-small-2">
                        از مجموع {users?.listUser?.length || 0} کاربر
                    </CardText>
                </div>

            </CardHeader>
            <CardBody>{renderStates()}</CardBody>
        </Card></div>
    )
}
export default DashboardUsersData;