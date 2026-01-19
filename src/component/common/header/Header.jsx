import React, { useState, useEffect } from 'react';
import { Menu, X, Zap, ChevronDown, Headphones, CreditCard, Repeat, Link2, FileText, Store, QrCode, Smartphone, Globe } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

   
    const menuData = {
        Payments: [
            {
                section: 'PAYMENT SOLUTIONS',
                items: [
                    { icon: <CreditCard size={16} />, title: 'Payment Gateway', desc: 'Accept payments on your website' },
                    { icon: <Link2 size={16} />, title: 'Payment Links', desc: 'Share payment links via SMS, email, messenger' },
                    { icon: <FileText size={16} />, title: 'Payment Pages', desc: 'No code payment pages' },
                    { icon: <Repeat size={16} />, title: 'Subscriptions', desc: 'Automated recurring payments' }
                ]
            },
            {
                section: 'ADVANCED FEATURES',
                items: [
                    { icon: <QrCode size={16} />, title: 'QR Codes', desc: 'Accept payments via QR' },
                    { icon: <Globe size={16} />, title: 'Smart Routing', desc: 'Increase success rates' }
                ]
            }
        ],
        Banking: [
            {
                section: 'ACCEPT PAYMENTS ONLINE',
                items: [
                    { icon: <CreditCard size={16} />, title: 'Payment Aggregator', desc: 'Accepting payments made easy for businesses' },
                    { icon: <CreditCard size={16} />, title: 'Payment Gateway', desc: 'Payments on your Website & App' },
                    { icon: <Link2 size={16} />, title: 'Payment Links', desc: 'Create & send links to collect money' },
                    { icon: <FileText size={16} />, title: 'Payment Pages', desc: 'Get paid with personalized page' },
                    { icon: <Store size={16} />, title: 'Webstore', desc: 'List, sell, get paid in minutes', badge: 'NEW' },
                    { icon: <QrCode size={16} />, title: 'QR Codes', desc: 'Multi-feature QR for your business' }
                ]
            },
            {
                section: 'ACCEPT PAYMENTS OFFLINE',
                items: [
                    { icon: <Smartphone size={16} />, title: 'Razorpay POS', desc: 'Accept Payments In-Store', badge: 'NEW' }
                ]
            },
            {
                section: 'ACCEPT INTERNATIONAL PAYMENTS',
                items: [
                    { icon: <Globe size={16} />, title: 'International Payments', desc: 'Accept payments from across the globe' }
                ]
            }
        ],
        Payroll: [
            {
                section: 'PAYROLL MANAGEMENT',
                items: [
                    { icon: <CreditCard size={16} />, title: 'Automated Payroll', desc: 'Process salaries automatically' },
                    { icon: <FileText size={16} />, title: 'Tax Compliance', desc: 'Stay compliant with tax regulations' },
                    { icon: <Repeat size={16} />, title: 'Reimbursements', desc: 'Manage employee reimbursements' }
                ]
            },
            {
                section: 'EMPLOYEE BENEFITS',
                items: [
                    { icon: <Globe size={16} />, title: 'Benefits Portal', desc: 'Manage employee benefits easily' }
                ]
            }
        ],
        Engage: [
            {
                section: 'CUSTOMER ENGAGEMENT',
                items: [
                    { icon: <CreditCard size={16} />, title: 'Offers & Coupons', desc: 'Create promotional offers' },
                    { icon: <Repeat size={16} />, title: 'Loyalty Programs', desc: 'Reward your loyal customers' },
                    { icon: <FileText size={16} />, title: 'Campaigns', desc: 'Run marketing campaigns' }
                ]
            },
            {
                section: 'ANALYTICS',
                items: [
                    { icon: <Globe size={16} />, title: 'Customer Insights', desc: 'Understand customer behavior' }
                ]
            }
        ],
        Partners: [
            {
                section: 'PARTNERSHIP PROGRAMS',
                items: [
                    { icon: <CreditCard size={16} />, title: 'Referral Program', desc: 'Earn by referring businesses' },
                    { icon: <Store size={16} />, title: 'Agency Partners', desc: 'Partner with us as an agency' },
                    { icon: <Globe size={16} />, title: 'Tech Partners', desc: 'Integrate and grow together' }
                ]
            },
            {
                section: 'RESOURCES',
                items: [
                    { icon: <FileText size={16} />, title: 'Partner Portal', desc: 'Access partner resources' }
                ]
            }
        ],
        Resources: [
            {
                section: 'LEARN',
                items: [
                    { icon: <FileText size={16} />, title: 'Documentation', desc: 'Integrate with our detailed docs' },
                    { icon: <FileText size={16} />, title: 'Blog', desc: 'Read the latest news and articles' },
                    { icon: <FileText size={16} />, title: 'API Reference', desc: 'Explore our API endpoints' }
                ]
            },
            {
                section: 'SUPPORT',
                items: [
                    { icon: <FileText size={16} />, title: 'Help Center', desc: 'Get help with common questions' },
                    { icon: <FileText size={16} />, title: 'Contact Us', desc: 'Reach out to our support team' }
                ]
            }
        ]
    };

    const handleMouseEnter = (menuName) => {
        if (!isMobile && menuData[menuName]) {
            setActiveDropdown(menuName);
        }
    };

    const handleMouseLeave = () => {
        if (!isMobile) {
            setActiveDropdown(null);
        }
    };

    return (
        <>
            <nav style={styles.navbar}>
                <div style={styles.navbarContainer}>
                    {/* Logo */}


                    {/* Desktop Navigation */}
                    {!isMobile && (
                        <>

                            <div style={styles.desktopNav}>
                                <ul style={styles.navItems}>
                                    <div style={styles.logoText}>
                                        {/* <span style={styles.logoIcon}>⚡</span> */}
                                        Razorpay
                                    </div>
                                    {['Payments', 'Banking+', 'Payroll', 'Engage', 'Partners', 'Resources', 'Pricing'].map((item) => {
                                        const menuKey = item.replace('+', '');
                                        const hasDropdown = menuData[menuKey] && menuData[menuKey].length > 0;

                                        return (
                                            <li
                                                key={item}
                                                style={styles.navItem}
                                                onMouseEnter={() => handleMouseEnter(menuKey)}
                                                onMouseLeave={handleMouseLeave}
                                            >
                                                <button
                                                    style={{
                                                        ...styles.navLink,
                                                        ...(activeDropdown === menuKey && styles.navLinkActive)
                                                    }}
                                                >
                                                    {item}
                                                    {/* {hasDropdown && (
                            <ChevronDown
                              size={14}
                              strokeWidth={2}
                              style={{
                                transition: 'transform 0.2s ease',
                                transform: activeDropdown === menuKey ? 'rotate(180deg)' : 'rotate(0deg)'
                              }}
                            />
                          )} */}
                                                </button>

                                                {/* Dropdown Menu */}
                                                {hasDropdown && activeDropdown === menuKey && (
                                                    <div style={styles.dropdownContainer}>
                                                        <div style={styles.dropdownGrid}>
                                                            {menuData[menuKey].map((section, idx) => (
                                                                <div key={idx}>
                                                                    <div style={styles.sectionTitle}>{section.section}</div>
                                                                    {section.items.map((item, itemIdx) => (
                                                                        <a
                                                                            key={itemIdx}
                                                                            href="#"
                                                                            style={styles.dropdownItem}
                                                                            onMouseEnter={(e) => {
                                                                                e.currentTarget.style.backgroundColor = '#f5f8fa';
                                                                            }}
                                                                            onMouseLeave={(e) => {
                                                                                e.currentTarget.style.backgroundColor = 'transparent';
                                                                            }}
                                                                        >
                                                                            <div style={styles.itemIcon}>
                                                                                {item.icon}
                                                                            </div>
                                                                            <div style={styles.itemContent}>
                                                                                <div style={styles.itemTitle}>
                                                                                    {item.title}
                                                                                    {item.badge && <span style={styles.badge}>{item.badge}</span>}
                                                                                </div>
                                                                                <div style={styles.itemDesc}>{item.desc}</div>
                                                                            </div>
                                                                        </a>
                                                                    ))}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Right Section */}
                            <div style={styles.rightSection}>
                                <button
                                    style={styles.iconBtn}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <Headphones size={20} />
                                </button>

                                <button
                                    style={styles.countrySelector}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <div style={styles.flag}>
                                        <svg viewBox="0 0 24 16" style={{ width: '100%', height: '100%' }}>
                                            <rect width="24" height="5.33" fill="#FF9933" />
                                            <rect y="5.33" width="24" height="5.33" fill="#FFFFFF" />
                                            <rect y="10.67" width="24" height="5.33" fill="#138808" />
                                            <circle cx="12" cy="8" r="1.6" fill="#000080" />
                                        </svg>
                                    </div>
                                    <ChevronDown size={14} />
                                </button>

                                <button
                                    style={styles.btnLogin}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                                    }}
                                >
                                    Login
                                </button>

                                <button
                                    style={styles.btnSignup}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-1px)';
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    Sign Up →
                                </button>
                            </div>
                        </>
                    )}

                    {/* Mobile Menu Button */}
                    {isMobile && (
                        <button style={styles.mobileMenuBtn} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    )}
                </div>
            </nav>

            {/* Spacer for fixed navbar */}
            <div style={{ height: '65px' }} />

            {/* Demo Content */}
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
                padding: '60px 20px',
                color: '#333',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#0078D4' }}>Razorpay Style Navbar</h1>
                <p style={{ fontSize: '1.1rem', color: '#666' }}>Hover over "Banking+" or "Resources" to see the dropdown menus</p>
            </div>
        </>
    );
};

export default Navbar;


 const styles = {
        navbar: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            background: 'transparent',
            backdropFilter: 'blur(10px)',
            //   boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
        },
        navbarContainer: {
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '40px 0px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '65px'
        },
        logoText: {
            fontSize: '1.3rem',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            cursor: 'pointer'
        },
        logoIcon: {
            fontSize: '1.5rem',
            fontStyle: 'italic'
        },
        desktopNav: {
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            flex: 1,
            justifyContent: 'center',
            marginLeft: '-250px'
        },
        navItems: {
            display: 'flex',
            gap: '2px',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            alignItems: 'center'
        },
        navItem: {
            position: 'relative'
        },
        navLink: {
            background: 'none',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.95)',
            fontSize: '1.2rem',
            //   fontWeight: 500,
            padding: '20px 16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            transition: 'all 0.2s ease',
            position: 'relative',
            whiteSpace: 'nowrap'
        },
        navLinkActive: {
            color: '#ffffff',
            fontWeight: 600
        },
        rightSection: {
            display: 'flex',
            gap: '0px',
            alignItems: 'center',
            marginRight: '4rem'
        },
        iconBtn: {
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '6px',
            transition: 'all 0.2s ease'
        },
        countrySelector: {
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'transparent',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            padding: '6px 10px',
            borderRadius: '6px',
            transition: 'all 0.2s ease'
        },
        flag: {
            width: '24px',
            height: '16px',
            borderRadius: '2px',
            overflow: 'hidden'
        },
        btnLogin: {
            background: 'transparent',
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
            color: '#ffffff',
            padding: '8px 20px',
            borderRadius: '4px',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.3s ease'
        },
        btnSignup: {
            background: '#ffffff',
            border: 'none',
            color: '#0078D4',
            padding: '9px 20px',
            borderRadius: '4px',
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
        },
        dropdownContainer: {
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-10%)',
            width: '850px',
            maxWidth: '90vw',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '30px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
            marginTop: '8px',
            zIndex: 2000
        },

    dropdownGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '15px'
        },
        sectionTitle: {
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#999',
            textTransform: 'uppercase',
            letterSpacing: '1.2px',
            marginBottom: '12px',
            paddingLeft: '4px'
        },
        dropdownItem: {
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            padding: '10px 8px',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            textDecoration: 'none',
            marginBottom: '2px'
        },
        itemIcon: {
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            background: 'linear-gradient(135deg, #0078D4 0%, #2980B9 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
        },
        itemContent: {
            flex: 1
        },
        itemTitle: {
            fontSize: '0.9rem',
            fontWeight: 600,
            color: '#1a1a1a',
            marginBottom: '3px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
        },
        itemDesc: {
            fontSize: '0.8rem',
            color: '#666',
            lineHeight: 1.3
        },
        badge: {
            fontSize: '0.6rem',
            fontWeight: 700,
            color: '#0078D4',
            backgroundColor: '#E3F2FD',
            padding: '2px 5px',
            borderRadius: '3px',
            textTransform: 'uppercase'
        },
        mobileMenuBtn: {
            background: 'none',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            padding: '8px'
        }
    };
