import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const FoodCard = ({ item }) => {
    const dispatch = useDispatch();

    return (
        <div
            className="overflow-hidden rounded-4 animate-fade-in"
            style={{
                background: '#1e293b',
                border: '1px solid rgba(255,255,255,0.08)',
                transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5)';
                e.currentTarget.style.borderColor = '#10b981';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
            }}
        >
            {/* Image Section */}
            <div style={{ position: 'relative', height: '200px', overflow: 'hidden', flexShrink: 0 }}>
                <img
                    src={item.img}
                    alt={item.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.4s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    onError={e => {
                        e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
                    }}
                />
                {/* Rating Badge */}
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    backdropFilter: 'blur(8px)',
                    color: '#f8fafc',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    border: '1px solid rgba(255,255,255,0.15)'
                }}>
                    ⭐ {item.rating}
                </div>
                {/* Category Badge */}
                <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    background: 'rgba(16, 185, 129, 0.2)',
                    backdropFilter: 'blur(8px)',
                    color: '#10b981',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    border: '1px solid rgba(16,185,129,0.4)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>
                    {item.category}
                </div>
            </div>

            {/* Content Section — always below image, always visible */}
            <div style={{
                padding: '1.2rem 1.4rem',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
                background: '#1e293b'
            }}>
                <h5 style={{
                    margin: '0 0 0.5rem',
                    fontWeight: '700',
                    fontSize: '1.05rem',
                    color: '#f8fafc',
                    lineHeight: '1.3'
                }}>
                    {item.name}
                </h5>
                <p style={{ margin: '0 0 1.2rem', fontSize: '0.82rem', color: '#94a3b8' }}>
                    Premium Campus Dining
                </p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 'auto'
                }}>
                    <div style={{
                        background: 'rgba(251, 191, 36, 0.12)',
                        border: '1px solid rgba(251, 191, 36, 0.35)',
                        borderRadius: '10px',
                        padding: '0.3rem 0.9rem',
                        color: '#fbbf24',
                        fontWeight: '700',
                        fontSize: '1.15rem'
                    }}>
                        ₹{item.price}
                    </div>
                    <button
                        style={{
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            border: 'none',
                            color: '#fff',
                            borderRadius: '999px',
                            padding: '0.45rem 1.4rem',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: '0 4px 15px rgba(16,185,129,0.3)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.boxShadow = '0 6px 20px rgba(16,185,129,0.5)'}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 15px rgba(16,185,129,0.3)'}
                        onClick={() => dispatch(addToCart(item))}
                    >
                        + Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
