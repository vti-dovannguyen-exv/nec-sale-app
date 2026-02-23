import React from 'react';
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";

interface GridPosition {
  column: number;
  row: number;
}

interface GridSize {
  columns: number;
  rows: number;
}

interface SubMenu {
  subMenuOrder: number;
  menuNumber: string;
  menuName: string;
  price: number;
  menuSize?: { height: number; width: number };
}

interface MenuItem {
  menuItemId: number;
  categoryId: number;
  displayOrder: number;
  masterButtonId: number;
  buttonType: string;
  gridPosition: GridPosition;
  gridSize: GridSize;
  menuNumber?: string;
  menuName?: string;
  price?: number;
  subMenus?: SubMenu[];
  backgroundColor?: string;
  fontColor?: string;
  fontSize?: number;
  imageDisplayMode?: string;
  image?: string | null;
  categoryButtonSetting?: {
    imageDisplayMode?: string;
    backgroundColor?: string;
    fontColor?: string;
    fontSize?: number;
  };
}

interface PatternData {
  patternName: string;
  description: string;
  screenConfig: {
    grid: {
      columns: number;
      rows: number;
      totalSlots: number;
    };
  };
  menuItems: MenuItem[];
}

interface MenuPatternRendererProps {
  patternData: PatternData;
  onMenuClick: (menu: { menuNumber?: string; menuName?: string; price?: number; subMenus?: SubMenu[] }, buttonType: string) => void;
}

export default function MenuPatternRenderer({ patternData, onMenuClick }: MenuPatternRendererProps) {
  const { grid } = patternData.screenConfig;
  // Sắp xếp menu items theo displayOrder
  const menuItems = [...patternData.menuItems].sort((a, b) => a.displayOrder - b.displayOrder);

  // Tính toán kích thước slot dựa trên button nhỏ (168px width x 112px height)
  // Nhưng để đơn giản, ta dùng một kích thước cố định cho mỗi slot
  const slotWidth = 168;
  const slotHeight = 112;
  const gap = 8;

  // Render một menu item
  const renderMenuItem = (item: MenuItem) => {
    // CSS Grid sử dụng 1-based indexing
    const gridColumnStart = item.gridPosition.column;
    const gridColumnEnd = item.gridPosition.column + item.gridSize.columns;
    const gridRowStart = item.gridPosition.row;
    const gridRowEnd = item.gridPosition.row + item.gridSize.rows;

    const style: React.CSSProperties = {
      gridColumn: `${gridColumnStart} / ${gridColumnEnd}`,
      gridRow: `${gridRowStart} / ${gridRowEnd}`,
      backgroundColor: item.backgroundColor || '#F2F1E0',
      color: item.fontColor || '#4680FF',
      fontSize: item.fontSize ? `${item.fontSize}px` : '18px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '8px',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      overflow: 'hidden',
      position: 'relative',
      transition: 'all 0.2s',
      boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
    };

    // Xử lý button multi (có subMenus)
    if (item.subMenus && item.subMenus.length > 0) {
      const isHorizontal = item.buttonType.includes('横');
      const isVertical = item.buttonType.includes('縦');
      
      return (
        <div
          key={item.menuItemId}
          style={style}
          className="hover:shadow-lg"
        >
          <div style={{
            display: 'flex',
            flexDirection: isHorizontal ? 'row' : 'column',
            width: '100%',
            height: '100%',
            gap: '4px',
          }}>
            {item.subMenus.map((subMenu, index) => {
              const subStyle: React.CSSProperties = {
                flex: 1,
                backgroundColor: item.categoryButtonSetting?.backgroundColor || item.backgroundColor || '#F2F1E0',
                color: item.categoryButtonSetting?.fontColor || item.fontColor || '#4680FF',
                fontSize: item.categoryButtonSetting?.fontSize ? `${item.categoryButtonSetting.fontSize}px` : '14px',
                padding: '4px',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: 0,
                cursor: 'pointer',
                border: '1px solid rgba(0,0,0,0.1)',
              };

              return (
                <div
                  key={index}
                  style={subStyle}
                  onClick={() => {
                    onMenuClick({ menuNumber: subMenu.menuNumber, menuName: subMenu.menuName, price: subMenu.price }, item.buttonType);
                  }}
                  className="hover:opacity-80 hover:shadow-md transition-all"
                >
                  {item.categoryButtonSetting?.imageDisplayMode === 'あり' && (
                    <div style={{ width: '100%', height: '60%', marginBottom: '4px', borderRadius: '4px', overflow: 'hidden' }}>
                      <img 
                        src={imgRectangle19} 
                        alt={subMenu.menuName}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <div style={{ fontSize: '12px', fontWeight: 'bold', textAlign: 'center', wordBreak: 'break-word' }}>{subMenu.menuName}</div>
                  <div style={{ fontSize: '10px', marginTop: '2px', fontWeight: 'bold' }}>¥{subMenu.price}</div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Button đơn (không có subMenus)
    const hasImage = item.imageDisplayMode === '全体' || item.imageDisplayMode === 'あり';
    
    return (
      <div
        key={item.menuItemId}
        style={style}
        onClick={() => onMenuClick({ 
          menuNumber: item.menuNumber, 
          menuName: item.menuName, 
          price: item.price 
        }, item.buttonType)}
        className="hover:shadow-lg"
      >
        {hasImage && (
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0,
            zIndex: 0,
          }}>
            <img 
              src={item.image || imgRectangle19} 
              alt={item.menuName || ''}
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                opacity: item.imageDisplayMode === '全体' ? 1 : 0.7,
              }}
            />
            {item.imageDisplayMode === '全体' && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
              }} />
            )}
          </div>
        )}
        <div style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '8px',
          wordBreak: 'break-word',
        }}>
          {item.menuName && (
            <div style={{ 
              fontWeight: 'bold',
              marginBottom: '4px',
              textShadow: hasImage && item.imageDisplayMode === '全体' ? '0 1px 2px rgba(0,0,0,0.8)' : 'none',
              textAlign: 'center',
            }}>
              {item.menuName}
            </div>
          )}
          {item.price !== undefined && (
            <div style={{ 
              fontSize: item.fontSize ? `${Math.max(item.fontSize - 4, 12)}px` : '14px',
              textShadow: hasImage && item.imageDisplayMode === '全体' ? '0 1px 2px rgba(0,0,0,0.8)' : 'none',
              fontWeight: 'bold',
            }}>
              ¥{item.price}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Tính số hàng tối đa cần render
  const maxRow = Math.max(...menuItems.map(item => item.gridPosition.row + item.gridSize.rows - 1), 0);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${grid.columns}, ${slotWidth}px)`,
      gridAutoRows: `${slotHeight}px`,
      gap: `${gap}px`,
      width: '100%',
      padding: '16px',
      minHeight: `${maxRow * (slotHeight + gap)}px`,
    }}>
      {menuItems.map(item => renderMenuItem(item))}
    </div>
  );
}
