import { Component, useState } from 'react';
import { Form } from 'antd';
import * as UI from 'my-ui-lib-ubicross';

const notify = (message) => UI.UtilNotify.success(message);
const options = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
];
const menuItems = options.map(({ value, label }) => ({
  key: value,
  label,
  onClick: () => notify(`Selected ${label.toLowerCase()}`),
}));
const columns = [
  { title: 'Item', dataIndex: 'name' },
  { title: 'Status', dataIndex: 'status' },
];
const rows = Array.from({ length: 30 }, (_, index) => ({
  key: index,
  name: `Sample item ${index + 1}`,
  status: index % 2 ? 'Pending' : 'Ready',
}));

function DemoIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ButtonExample() {
  const [clicks, setClicks] = useState(0);
  return (
    <>
      <UI.MyFlex wrap="wrap" gap="small" align="center">
        <UI.MyButton
          type="primary"
          label="Primary"
          suffixIcon={<span aria-hidden="true">→</span>}
          onClick={() => setClicks((count) => count + 1)}
        />
        <UI.MyButton>Default</UI.MyButton>
        <UI.MyButton type="primary" disabled>Disabled</UI.MyButton>
      </UI.MyFlex>
      <p className="preview_feedback" role="status">Primary clicks: {clicks}</p>
    </>
  );
}

function InputExample() {
  const [input, setInput] = useState('');
  return (
    <>
      <UI.InputText aria-label="Example text" placeholder="Type something…" onChange={setInput} />
      <p className="preview_feedback">Value: {input || 'Empty'}</p>
    </>
  );
}

function PaginationExample() {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  return (
    <UI.MyPagination
      total={100}
      current={page}
      pageSize={pageSize}
      onChange={setPage}
      onShowSizeChange={(nextPage, nextSize) => {
        setPage(nextPage);
        setPageSize(nextSize);
      }}
    />
  );
}

function InfiniteTableExample() {
  const [page, setPage] = useState(0);
  return (
    <UI.MyTableInfinity
      columns={columns}
      dataSource={rows.slice(0, (page + 1) * 10)}
      height={236}
      page={page}
      perPage={10}
      total={rows.length}
      onChangePage={setPage}
    />
  );
}

function formField(name, field, initialValues) {
  return (
    <Form name={name} layout="vertical" initialValues={initialValues}>
      {field}
    </Form>
  );
}

const catalog = {
  'Buttons and actions': {
    MyButton: <ButtonExample />,
    MyButtonConfirm: <UI.MyButtonConfirm label="Confirm action" onConfirm={() => notify('Confirmed')} />,
    MyButtonConfirmDelete: (
      <UI.MyButtonConfirmDelete label="Confirm deletion" onConfirm={() => notify('Deleted sample')} />
    ),
    MyButtonCopy: <UI.MyButtonCopy label="Copy this sample" />,
    MyButtonDanger: <UI.MyButtonDanger label="Danger action" />,
    MyButtonDelete: <UI.MyButtonDelete label="Delete" withIcon />,
    MyButtonFilled: <UI.MyButtonFilled label="Filled action" />,
    MyButtonLink: <UI.MyButtonLink label="Link button" />,
    MyButtonMain: <UI.MyButtonMain label="Main action" />,
    MyButtonPageHeader: <UI.MyButtonPageHeader label="New item" />,
    MyButtonRound: <UI.MyButtonRound icon={<DemoIcon />} aria-label="Add item" />,
    MyButtonRoundConfirmDelete: (
      <UI.MyButtonRoundConfirmDelete
        icon={<span aria-hidden="true">×</span>}
        aria-label="Delete sample item"
        okText="Delete"
        cancelText="Cancel"
        onConfirm={() => notify('Deleted sample')}
      />
    ),
    MyButtonSecondary: <UI.MyButtonSecondary label="Secondary action" />,
    MyButtonText: <UI.MyButtonText label="Text action" />,
    CopyableTextBg: <UI.CopyableTextBg label="Copyable reference 042" />,
  },
  'Inputs and forms': {
    FormApp: (
      <UI.FormApp name="sampleForm" onFinish={() => notify('Sample form submitted')}>
        <UI.InputTextFormItem name="sample" label="Sample field" required />
        <UI.MyButtonMain form="sampleForm" label="Submit sample" />
      </UI.FormApp>
    ),
    InputText: <InputExample />,
    InputTextFormItem: formField('text', <UI.InputTextFormItem name="text" label="Name" />),
    InputTextAreaFormItem: formField('notes', <UI.InputTextAreaFormItem name="notes" label="Notes" />),
    InputEmailFormItem: formField('email', <UI.InputEmailFormItem name="email" label="Email" />),
    InputNumberFormItem: formField('quantity', <UI.InputNumberFormItem name="quantity" label="Quantity" />),
    InputPasswordFormItem: formField('password', <UI.InputPasswordFormItem name="password" label="Password" />),
    InputPasswordConfirmFormItem: formField(
      'confirmation',
      <UI.InputPasswordConfirmFormItem name="confirmation" label="Confirm password" />,
      { password: 'Sample123!' },
    ),
    InputOtpFormItem: formField(
      'formCode',
      <UI.InputOtpFormItem name="code" label="Verification code" length={4} autoFocus={false} />,
    ),
    MyOtpInput: <UI.MyOtpInput autoFocus={false} onComplete={() => notify('Code entered')} />,
    MySearchInput: <UI.MySearchInput aria-label="Search samples" placeholder="Search samples" />,
    MyCheckBox: <UI.MyCheckBox>Enable setting</UI.MyCheckBox>,
    CheckBoxFormItem: formField('check', <UI.CheckBoxFormItem name="check" label="Accept sample terms" />),
    MyColorPicker: formField(
      'color',
      <UI.MyColorPicker name="color" label="Accent" />,
      { color: '#7c3aed' },
    ),
    MySegmented: <UI.MySegmented options={options} defaultValue="daily" />,
    MySegmentedFormItem: formField(
      'segment',
      <UI.MySegmentedFormItem name="segment" label="Frequency" options={options} />,
      { segment: 'daily' },
    ),
    MySelect: <UI.MySelect options={options} placeholder="Choose a frequency" block />,
    MySelectFormItem: formField(
      'frequency',
      <UI.MySelectFormItem name="frequency" label="Frequency" options={options} block />,
    ),
    MySelectWrapper: <UI.MySelectWrapper options={options} placeholder="Choose an option" style={{ width: 200 }} />,
    MySwitch: <UI.MySwitch label="Enable reminders" aria-label="Enable reminders" />,
    MySwitchFormItem: formField('reminders', <UI.MySwitchFormItem name="reminders" label="Reminders" />),
    MySwitchFormItemNumVal: formField(
      'visibility',
      <UI.MySwitchFormItemNumVal name="enabled" label="Visibility" />,
      { enabled: 1 },
    ),
    PercentInput: formField('percent', <UI.PercentInput name="percent" label="Completion" />, { percent: 35 }),
    SelectTheme: <UI.SelectTheme defaultValue="system" style={{ width: 200 }} />,
  },
  'Navigation and overlays': {
    MyDefaultDropDown: <UI.MyDefaultDropDown title="Frequency menu" menuProps={{ items: menuItems }} trigger={['click']} />,
    MyDefaultDropdownButton: (
      <UI.MyDefaultDropdownButton title="Run sample" dropdownMenuItems={menuItems} onClick={() => notify('Sample run')} />
    ),
    MyDropDown: <UI.MyDropDown items={menuItems}><UI.MyButton>Show options</UI.MyButton></UI.MyDropDown>,
    MyDrawer: <UI.MyDrawer label="Open drawer" title="Sample drawer"><p>Drawer content</p></UI.MyDrawer>,
    MyDrawerButtons: <UI.MyDrawerButtons closeDrawer={() => notify('Drawer button clicked')} />,
    MyDrawerFilter: <UI.MyDrawerFilter title="Sample filters"><UI.MyCheckBox>Show ready items</UI.MyCheckBox></UI.MyDrawerFilter>,
    MyLink: <UI.MyLink path="/" label="Test router link" onClick={() => notify('Router link opened')} />,
    MyLinkA: <UI.MyLinkA href="#component-MyLinkA" label="Test anchor link" underline />,
    MyModal: (
      <UI.MyModal
        title="Sample modal"
        trigerText={<UI.MyButton>Open modal</UI.MyButton>}
        onOk={() => notify('Modal confirmed')}
      >
        <p>Modal content</p>
      </UI.MyModal>
    ),
    MyModalFooter: (
      <UI.MyModalFooter
        footerExtra="Sample footer"
        handleCancel={() => notify('Cancelled')}
        onOk={() => notify('Confirmed')}
      />
    ),
    MyTabsCard: (
      <UI.MyTabsCard items={[
        { key: 'summary', label: 'Summary', children: 'Summary content' },
        { key: 'details', label: 'Details', children: 'Details content' },
      ]} />
    ),
    MyTooltip: <UI.MyTooltip title="This is a sample tooltip"><UI.MyButton>Hover for tooltip</UI.MyButton></UI.MyTooltip>,
    NotificationProvider: <UI.MyButton onClick={() => notify('Sample notification')}>Show notification</UI.MyButton>,
  },
  'Layout and typography': {
    Div: <UI.Div>Example container</UI.Div>,
    MyCard: <UI.MyCard title="Sample card">Card content</UI.MyCard>,
    MyCardTransparent: <UI.MyCardTransparent>Transparent card content</UI.MyCardTransparent>,
    MyDefaultPageHeader: <UI.MyDefaultPageHeader left="Page title" right={<UI.MyButton>Page action</UI.MyButton>} />,
    MyPageHeader: <UI.MyPageHeader title="Preview heading" subTitle="Preview subtitle" onBack={() => notify('Back clicked')} />,
    MyDivider: <UI.MyDivider />,
    MyDividerOr: <UI.MyDividerOr />,
    MyDividerSmall: <UI.MyDividerSmall />,
    MyFlex: <UI.MyFlex gap={16} block><span>First</span><span>Second</span></UI.MyFlex>,
    MyFlexCenter: <UI.MyFlexCenter><span>Centered content</span></UI.MyFlexCenter>,
    MyFlexVertical: <UI.MyFlexVertical><span>First row</span><span>Second row</span></UI.MyFlexVertical>,
    MySpace: <UI.MySpace size="large"><span>First</span><span>Second</span></UI.MySpace>,
    MySpaceColumn: <UI.MySpaceColumn><span>First row</span><span>Second row</span></UI.MySpaceColumn>,
    MyText: <UI.MyText>Sample text</UI.MyText>,
    MyTextBold: <UI.MyTextBold>Bold text</UI.MyTextBold>,
    MyTextSecondary: <UI.MyTextSecondary>Secondary text</UI.MyTextSecondary>,
    MyTextTitle: <UI.MyTextTitle>Sample title</UI.MyTextTitle>,
  },
  'Data and feedback': {
    MyAlert: (
      <UI.MyFlex vertical gap="small">
        <UI.MyAlert title="Changes saved" type="success" showIcon />
        <UI.MyAlert title="Review this setting before continuing" type="warning" showIcon />
      </UI.MyFlex>
    ),
    MyDataEmpty: <UI.MyDataEmpty description="No sample results" />,
    MyDefaultCenteredColumn: <UI.MyDefaultCenteredColumn>Centered cell</UI.MyDefaultCenteredColumn>,
    MyDefaultSortArrows: <UI.MyDefaultSortArrows sortOrder="ascend" />,
    MyIcon: <UI.MyIcon icon={<DemoIcon />} />,
    MyImage: <UI.MyImage src="./logo192.png" alt="Sample image" width={72} />,
    MyList: <UI.MyList data={['Alpha', 'Beta']} renderItem={(item) => item} onSelectItem={notify} />,
    MyPagination: <PaginationExample />,
    MyStatistic: <UI.MyStatistic title="Items" value={42} />,
    MyStatisticBold: <UI.MyStatisticBold title="Total" value={128} />,
    MyTable: <UI.MyTable columns={columns} dataSource={rows.slice(0, 3)} />,
    MyTableInfinity: <InfiniteTableExample />,
    MyTag: <UI.MyTag label="Ready" color="success" />,
    NumberWithBg: <UI.NumberWithBg number={7} />,
    NumberWithBgAndTitle: <UI.NumberWithBgAndTitle title="Open items" number={7} />,
    LoadingIconApp: <UI.LoadingIconApp size={24} />,
    LoadingIconAppAbsolute: <UI.LoadingIconAppAbsolute size={24} />,
    LoadingIconAppCenter: <UI.LoadingIconAppCenter size={24} divHeight={48} />,
  },
};

class DemoBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    const { error } = this.state;
    if (error) {
      return (
        <p className="catalog_error" role="alert">
          This demo crashed. <code>{error.message}</code>
        </p>
      );
    }

    return this.props.children;
  }
}

export default function ComponentCatalog() {
  return (
    <>
      <nav aria-label="Component groups" className="catalog_nav">
        {Object.keys(catalog).map((group, index) => (
          <a key={group} href={`#group-${index}`}>{group}</a>
        ))}
      </nav>
      {Object.entries(catalog).map(([group, components], index) => (
        <section key={group} aria-labelledby={`group-${index}`} className="preview_section">
          <h2 id={`group-${index}`}>{group}</h2>
          {Object.entries(components).map(([name, example]) => (
            <div key={name} id={`component-${name}`} className="catalog_example">
              <h3>{name}</h3>
              <DemoBoundary>{example}</DemoBoundary>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
